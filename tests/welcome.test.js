'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const welcome = require('../server/welcome');

// Transaction callbacks operate on snapshots and commit atomically; serialize
// concurrent calls to exercise duplicate signup/dispatch paths deterministically.
class MemoryDb {
  constructor() { this.docs = new Map(); this.tail = Promise.resolve(); }
  collection(name) { return { doc: id => this.ref(`${name}/${id}`) }; }
  ref(path) { return { path, update: data => this.runTransaction(async tx => { tx.update({ path }, data); }) }; }
  runTransaction(fn) {
    const work = this.tail.then(async () => {
      const staged = new Map(this.docs);
      const result = await fn({
        get: async ref => ({ exists: staged.has(ref.path), data: () => staged.get(ref.path) }),
        set: (ref, data) => staged.set(ref.path, data),
        create: (ref, data) => { assert(!staged.has(ref.path)); staged.set(ref.path, data); },
        update: (ref, data) => staged.set(ref.path, { ...staged.get(ref.path), ...data })
      });
      this.docs = staged; return result;
    });
    this.tail = work.catch(() => {}); return work;
  }
}
const settings = { apiKey: 'test-only', replyTo: 'us@42sai.io' };
const email = 'example@example.com';
const data = language => ({ language, market: language === 'ja' ? 'JP' : 'KR', geo_location: { country_code: null } });

test('Korean/Japanese content uses the matching site language and no unsupported promises', () => {
  for (const language of ['ko', 'ja']) {
    const msg = language === 'ko' ? require('../server/welcome-default.json') : welcome.message(language);
    assert(msg.htmlContent.includes(`lang="${language}"`));
    assert(msg.textContent.includes(`lang=${language}&utm_source=brevo`));
    assert(msg.subject.length > 0);
  }
});
test('disabled configuration does not queue mail', async () => {
  const db = new MemoryDb();
  const result = await welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), false);
  assert.equal(result.queued, false);
  assert.equal(db.docs.size, 1);
  assert.equal(welcome.config({ SAI_WELCOME_ENABLED: 'true' }), null);
});
test('concurrent cross-language registration creates exactly one job', async () => {
  const db = new MemoryDb();
  const result = await Promise.all([
    welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), true),
    welcome.saveSignup(db, 'sai_waitlist_jp', email, data('ja'), true)
  ]);
  assert.equal(result.filter(r => r.queued).length, 1);
  assert.equal(db.docs.get(`${welcome.OUTBOX}/${welcome.welcomeId(email)}`).language, 'ko');
});
test('existing historical signup receives no new welcome; attribution and date preserved', async () => {
  const db = new MemoryDb();
  const created = new Date('2026-01-01');
  db.docs.set(`sai_waitlist_kr/${email}`, { created_at: created, utm_source: 'original', geo_location: { country_code: 'KR' } });
  const result = await welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), true);
  assert.equal(result.queued, false);
  const saved = db.docs.get(`sai_waitlist_kr/${email}`);
  assert.equal(saved.created_at, created); assert.equal(saved.utm_source, 'original');
  assert.equal(saved.geo_location.country_code, 'KR');
});
test('database failure prevents email work', async () => {
  await assert.rejects(welcome.saveSignup({ runTransaction: async () => { throw Error('unavailable'); }, collection: () => ({ doc: () => ({}) }) }, 'sai_waitlist_kr', email, data('ko'), true));
});
test('concurrent dispatch sends once and reserves one daily attempt', async () => {
  const db = new MemoryDb();
  const job = await welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), true);
  let calls = 0;
  const send = async () => { calls++; return { status: 'accepted', message_id: 'test-message' }; };
  await Promise.all([welcome.dispatchWelcome(db, job.welcomeId, settings, send), welcome.dispatchWelcome(db, job.welcomeId, settings, send)]);
  assert.equal(calls, 1);
  assert.equal(db.docs.get(`${welcome.OUTBOX}/${job.welcomeId}`).status, 'accepted');
  await welcome.dispatchWelcome(db, job.welcomeId, settings, send); assert.equal(calls, 1);
});
test('daily quota postpones pending work without sending', async () => {
  const db = new MemoryDb(); const now = Date.now();
  const job = await welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), true);
  db.docs.set(`sai_mail_quota/${new Date(now).toISOString().slice(0, 10)}`, { attempts: welcome.DAILY_CAP });
  await welcome.dispatchWelcome(db, job.welcomeId, settings, async () => { assert.fail('must not send'); }, now + 1);
  assert(db.docs.get(`${welcome.OUTBOX}/${job.welcomeId}`).next_attempt_at > now);
});
test('uncertain delivery is not automatically retried', async () => {
  const db = new MemoryDb(); const job = await welcome.saveSignup(db, 'sai_waitlist_kr', email, data('ko'), true);
  let calls = 0; const send = async () => { calls++; return { status: 'uncertain', reason: 'network_or_timeout' }; };
  await welcome.dispatchWelcome(db, job.welcomeId, settings, send);
  await welcome.dispatchWelcome(db, job.welcomeId, settings, send, Date.now() + 7200000);
  assert.equal(calls, 1);
});
test('Brevo payload contains only recipient and confirmation content', async () => {
  let payload;
  const result = await welcome.sendWelcome({ email, language: 'ja', idempotency_key: 'test-id', health: 'DO_NOT_SEND' }, settings, async (url, request) => {
    payload = JSON.parse(request.body);
    assert.equal(request.headers['api-key'], 'test-only');
    return { ok: true, status: 201, json: async () => ({ messageId: 'abc' }) };
  });
  assert.equal(result.status, 'accepted'); assert.equal(payload.sender.email, 'us@42sai.io');
  assert.equal(payload.replyTo.email, settings.replyTo); assert(payload.htmlContent.includes('lang="ja"'));
  assert(!JSON.stringify(payload).includes('DO_NOT_SEND'));
});
test('rate limits retry; rejection and ambiguous provider responses do not', async () => {
  for (const [status, expected] of [[429,'pending'],[401,'failed'],[400,'failed'],[500,'uncertain']]) {
    const result = await welcome.sendWelcome({ email, language: 'ko' }, settings, async () => ({ status, ok: false }));
    assert.equal(result.status, expected);
  }
  assert.equal((await welcome.sendWelcome({ email }, settings, async () => { throw Error('timeout'); })).status, 'uncertain');
  assert.equal((await welcome.sendWelcome({ email }, settings, async () => ({ ok: true, json: async () => ({}) }))).status, 'uncertain');
});
test('retry authorization rejects missing, short and incorrect secrets', () => {
  const secret = 'x'.repeat(48);
  assert(!welcome.authorized(undefined, secret)); assert(!welcome.authorized('Bearer wrong', secret));
  assert(!welcome.authorized('Bearer short', 'short')); assert(welcome.authorized(`Bearer ${secret}`, secret));
});

test('SAI welcome replies use the same mailbox as the sender', () => {
  assert.equal(welcome.config({SAI_WELCOME_ENABLED:'true', BREVO_API_KEY:'mock'}).replyTo, 'us@42sai.io');
});

test('seasonal welcome is selected on the server, new signup only, and expires at KST midnight', async () => {
  const end = Date.parse('2027-01-01T00:00:00+09:00');
  const opt = 'showcase-20261218-v1';
  assert.deepEqual(welcome.message('ko',3,end-1),{templateId:3});
  assert.deepEqual(welcome.message('ko',3,end),{templateId:2});
  assert.deepEqual(welcome.message('ko','signup-and-invite-v1',end-1),{templateId:3});
  assert.deepEqual(welcome.message('ko','signup-and-invite-v1',end),{templateId:2});
  assert.deepEqual(welcome.message('ko',opt,end-1),{templateId:3});
  assert.deepEqual(welcome.message('ko',undefined,end-1),{templateId:2});
  assert.deepEqual(welcome.message('ko',opt,end),{templateId:2});
  const msg = require('../server/welcome-showcase.json');
  assert.match(msg.subject, /^\(광고\)/);
  for (const part of [msg.htmlContent, msg.textContent]) {
    for (const key of ['정식 출시에 맞춰','묘사서울','map.naver.com','calendar.google.com','us@42sai.io']) assert(part.includes(key),key);
    assert(!part.includes('base64,'));
    assert.doesNotMatch(part,/수신거부|070-4786-1360|아차산로|유비스랩/);
  }
  assert.equal((msg.htmlContent.match(/assets\/mail\/showcase-v7\//g)||[]).length, 6);
  assert.deepEqual(welcome.message('ko',opt,end),welcome.message('ko'));
  assert.deepEqual(welcome.message('ja',opt,end-1),welcome.message('ja'));
  for (const val of [undefined,false,'true',true]) {
    const db = new MemoryDb();
    const signup = value => welcome.saveSignup(db,'sai_waitlist_kr',email,{...data('ko'),skip_showcase:value===false},true);
    assert.equal((await signup(val)).queued,true);
    assert.equal((await signup(true)).queued,false);
    const job = db.docs.get(welcome.OUTBOX+'/'+welcome.welcomeId(email));
    assert.equal(job.showcase_opt_in,undefined);
    assert.equal(job.template_id,val!==false && Date.parse(job.created_at)<end ? 3 : 2);
    await welcome.sendWelcome(job,settings,async (_,req)=>{
      const body=JSON.parse(req.body);
      assert.equal(body.templateId,welcome.message('ko',job.template_id).templateId);
      for (const key of ['subject','htmlContent','textContent','params']) assert(!(key in body));
      assert.equal(body.to.length,1);
      return {ok:true,json:async()=>({messageId:'mock'})};
    });
  }
});
