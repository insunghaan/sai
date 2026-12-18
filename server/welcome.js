'use strict';
const { createHash, randomUUID, timingSafeEqual } = require('node:crypto');
const OUTBOX = 'sai_welcome_outbox';
const DAILY_CAP = 280;
const welcomeId = email => createHash('sha256').update(email.trim().toLowerCase()).digest('hex');

function config(env = process.env) {
  if (env.SAI_WELCOME_ENABLED !== 'true' || !env.BREVO_API_KEY?.trim()) return null;
  return { apiKey: env.BREVO_API_KEY.trim(), replyTo: 'us@42sai.io' };
}

const SHOWCASE_END = Date.parse('2027-01-01T00:00:00+09:00');
const SHOWCASE_OPT_IN = 'showcase-20261218-v1';
const INVITE_REQUEST = 'signup-and-invite-v1';

// Brevo templates in the SAI account. Keep HTML snapshots for recovery only.
const DEFAULT_TEMPLATE = 2;
const SHOWCASE_TEMPLATE = 3;
function message(language, optIn, now = Date.now()) {
  if (language === 'ja') return require('./welcome-ja.json');
  const showcase = language === 'ko' && [SHOWCASE_OPT_IN, INVITE_REQUEST].includes(optIn) && now < SHOWCASE_END;
  return { templateId: showcase ? SHOWCASE_TEMPLATE : DEFAULT_TEMPLATE };
}

async function sendWelcome(job, settings, fetcher = fetch) {
  let response;
  try {
    response = await fetcher('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': settings.apiKey, 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'SAI-Mailer/1.0' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        sender: { name: 'SAI', email: 'us@42sai.io' },
        to: [{ email: job.email }], replyTo: { email: settings.replyTo, name: 'SAI' },
        ...message(job.language, job.welcome_request || job.showcase_opt_in), headers: { idempotencyKey: job.idempotency_key },
        tags: ['sai-waitlist-welcome-v1', job.language === 'ja' ? 'ja' : 'ko']
      })
    });
  } catch { return { status: 'uncertain', reason: 'network_or_timeout' }; }
  if (response.status === 429) return { status: 'pending', reason: 'rate_limit' };
  if (!response.ok) return { status: response.status >= 500 ? 'uncertain' : 'failed', reason: `http_${response.status}` };
  try {
    const body = await response.json();
    if (typeof body.messageId === 'string' && body.messageId) return { status: 'accepted', message_id: body.messageId };
  } catch { /* Ambiguous acceptance must not be automatically resent. */ }
  return { status: 'uncertain', reason: 'missing_message_id' };
}

// Store the signup and the welcome job together. Both language lists are checked
// so switching languages or concurrent requests cannot create a second email.
async function saveSignup(db, collection, email, data, enabled = !!config()) {
  const ref = db.collection(collection).doc(email);
  const other = db.collection(collection === 'sai_waitlist_jp' ? 'sai_waitlist_kr' : 'sai_waitlist_jp').doc(email);
  const id = welcomeId(email);
  const jobRef = db.collection(OUTBOX).doc(id);
  const now = new Date();
  const candidate = { email, language: data.language, status: 'pending', attempts: 0,
    next_attempt_at: now.getTime(), created_at: now.toISOString(), idempotency_key: randomUUID() };
  if (data.language === 'ko' && now.getTime() < SHOWCASE_END) {
    // Record the combined signup request separately from the previous checkbox.
    if (data.welcome_request === INVITE_REQUEST) candidate.welcome_request = INVITE_REQUEST;
    else if (data.showcase_email === true) candidate.showcase_opt_in = SHOWCASE_OPT_IN;
  }
  return db.runTransaction(async tx => {
    const existing = await tx.get(ref);
    const otherExisting = await tx.get(other);
    const existingJob = await tx.get(jobRef);
    const old = existing.data() || {};
    const record = { ...data, email, created_at: old.created_at || now, updated_at: now };
    delete record.showcase_email;
    delete record.welcome_request;
    record.geo_location = { ...old.geo_location, ...Object.fromEntries(Object.entries(data.geo_location || {}).map(([key, value]) => [key, value || old.geo_location?.[key] || null])) };
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      if (!record[key] && old[key]) record[key] = old[key];
    }
    for (const key of Object.keys(record)) if (record[key] === undefined) delete record[key];
    tx.set(ref, record);
    const queued = enabled && !existing.exists && !otherExisting.exists && !existingJob.exists;
    if (queued) tx.create(jobRef, candidate);
    const created = record.created_at;
    return { alreadyExisted: existing.exists, createdAt: typeof created.toDate === 'function' ? created.toDate().toISOString() : new Date(created).toISOString(), welcomeId: id, queued };
  });
}

async function dispatchWelcome(db, id, settings = config(), send = sendWelcome, now = Date.now()) {
  if (!settings) return 'disabled';
  const ref = db.collection(OUTBOX).doc(id);
  const quota = db.collection('sai_mail_quota').doc(new Date(now).toISOString().slice(0, 10));
  const claim = await db.runTransaction(async tx => {
    const snap = await tx.get(ref); const job = snap.data();
    if (!job || job.status !== 'pending' || job.next_attempt_at > now) return null;
    const daily = await tx.get(quota); const attempts = Number(daily.data()?.attempts || 0);
    if (attempts >= DAILY_CAP) {
      tx.update(ref, { next_attempt_at: Date.parse(new Date(now).toISOString().slice(0, 10)) + 86400000 });
      return null;
    }
    tx.set(quota, { attempts: attempts + 1 });
    tx.update(ref, { status: 'sending', started_at: now, attempts: job.attempts + 1 });
    return job;
  });
  if (!claim) return 'skipped';
  const result = await send(claim, settings);
  await ref.update({ ...result, ...(result.status === 'accepted' ? { accepted_at: new Date().toISOString() } : { next_attempt_at: now + 3600000 }) });
  return result.status;
}

async function dispatchPending(db) {
  if (!config()) return { disabled: 1 };
  const jobs = await db.collection(OUTBOX).where('status', '==', 'pending')
    .where('next_attempt_at', '<=', Date.now()).orderBy('next_attempt_at').limit(10).get();
  const counts = {};
  for (const doc of jobs.docs) {
    const result = await dispatchWelcome(db, doc.id);
    counts[result] = (counts[result] || 0) + 1;
  }
  return counts;
}

function authorized(header, token = process.env.SAI_MAIL_WORKER_TOKEN) {
  if (!token || token.length < 32 || typeof header !== 'string') return false;
  const actual = Buffer.from(header); const expected = Buffer.from(`Bearer ${token}`);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

module.exports = { OUTBOX, DAILY_CAP, config, message, welcomeId, saveSignup, sendWelcome, dispatchWelcome, dispatchPending, authorized };
