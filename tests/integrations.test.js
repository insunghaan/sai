'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const {EventEmitter}=require('node:events');
const welcome=require('../server/welcome');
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
function app(options={}) {
  const db=new MemoryDb(), calls=[]; let handler;
  const settings={apiKey:'test-key',replyTo:'example@example.com'};
  const fetcher=async(url,opts)=>{
    if(url.startsWith('https://ipwho.is/')) return {ok:true,json:async()=>({success:true,country_code:options.country || 'KR'})};
    calls.push({url,body:JSON.parse(opts.body)});
    if(url.includes('brevo')) return {ok:true,json:async()=>({messageId:'test-message'})};
    await new Promise(r=>setTimeout(r,10));
    calls.push({completedSlack:true});
    return {ok:!options.slackFail,status:503,statusText:'test failure'};
  };
  const context={Buffer,URL,AbortSignal,console:{log(){},info(){},warn(){},error(){}},process:{env:{SLACK_WAITLIST_WEBHOOK_URL:'https://slack.invalid/test'}},__dirname:path.resolve(__dirname,'..'),fetch:fetcher,
    require(name){
      if(name==='node:http')return{createServer(fn){handler=fn;return{listen(){}}}};
      if(name==='@google-cloud/firestore')return{Firestore:class{constructor(){return db}}};
      if(name==='./server/welcome')return{...welcome,saveSignup:(...args)=>welcome.saveSignup(...args,true),dispatchWelcome:(db,id)=>welcome.dispatchWelcome(db,id,settings,(job,settings)=>welcome.sendWelcome(job,settings,fetcher))};
      if(name.startsWith('./server/'))return require('../'+name.slice(2));
      return require(name);
    }};
  vm.runInNewContext(fs.readFileSync(path.resolve(__dirname,'../server.js'),'utf8'),context);
  return{db,calls,entry(url='/?utm_source=instagram'){return new Promise(resolve=>{
    const req={method:'GET',url,headers:{'x-forwarded-for':'1.0.16.1','user-agent':'Mobile Safari'}};
    const res={statusCode:0,headers:{},setHeader(k,v){this.headers[k]=v},writeHead(code,headers){this.statusCode=code;Object.assign(this.headers,headers)},end(){resolve({status:this.statusCode,headers:this.headers})}};
    handler(req,res);
  })},submit(data){return new Promise(resolve=>{
    const req=new EventEmitter();req.method='POST';req.url='/api/waitlist';req.headers={};
    const res={statusCode:0,setHeader(){},writeHead(code){this.statusCode=code},end(body){resolve({status:this.statusCode,body:JSON.parse(body),slackCompleted:calls.some(c=>c.completedSlack)})}};
    handler(req,res);req.emit('data',JSON.stringify(data));req.emit('end');
  })}};
}
const payload=language=>({email:'test@example.com',consent:true,consent_version:'2026-09-17',language,survey_version:'2026-09-24',age_group:'25-30',subscription_plan:'premium',features:['sleep_share','timeline_archive'],feature:'sleep_share, timeline_archive',feature_label:'수면 공유, 둘만의 기록'});
for(const language of ['ko','ja'])test(`complete ${language} signup persists survey, queues one localized email and awaits Slack`,async()=>{
 const a=app(),result=await a.submit(payload(language));assert.equal(result.status,200);assert.equal(result.slackCompleted,true);
 const saved=a.db.docs.get(`sai_waitlist_${language==='ja'?'jp':'kr'}/test@example.com`);
 assert.equal(saved.age_group,'25-30');assert.equal(saved.subscription_plan,'premium');assert.equal(saved.country,null);assert.deepEqual(saved.features,['sleep_share','timeline_archive']);
 const mail=a.calls.find(c=>c.url?.includes('brevo'));if(language==='ko')assert.equal(mail.body.templateId,Date.now()<Date.parse('2027-01-01T00:00:00+09:00') ? 3 : 2);else assert(mail.body.htmlContent.includes(`lang="${language}"`));
 assert.equal(a.db.docs.get(`${welcome.OUTBOX}/${welcome.welcomeId('test@example.com')}`).status,'accepted');
 const slack=a.calls.find(c=>c.url?.includes('slack'));assert(slack.body.blocks[1].text.text.includes('25-30'));assert(slack.body.blocks[1].text.text.includes('프리미엄'));
 await a.submit(payload(language));assert.equal(a.calls.filter(c=>c.url?.includes('brevo')).length,1);
});
test('Slack failure does not undo a saved signup',async()=>{const a=app({slackFail:true});assert.equal((await a.submit(payload('ko'))).status,200);assert(a.db.docs.has('sai_waitlist_kr/test@example.com'));});
test('invalid survey never writes or sends notifications',async()=>{const a=app();assert.equal((await a.submit({...payload('ko'),age_group:'invalid'})).status,400);assert.equal(a.db.docs.size,0);assert.equal(a.calls.length,0);});

test('Slack notification includes utm_campaign and UTM fields when provided',async()=>{const a=app();await a.submit({...payload('ko'),email:'utm-test@example.com',utm_source:'instagram',utm_campaign:'sai_japan_slide_20260924'});const slack=a.calls.find(c=>c.url?.includes('slack'));assert(slack.body.blocks[1].text.text.includes('sai_japan_slide_20260924'));assert(slack.body.blocks[1].text.text.includes('instagram'));});

test('color signup stores each allowed preference and rejects absent or invalid colors before writes',async()=>{
 for(const [ring_color,label] of Object.entries({gold:'골드',silver:'실버',rose_gold:'로즈골드',black:'블랙'})) {
  const a=app();const result=await a.submit({...payload('ko'),survey_version:'2026-10-27-color',ring_color});
  assert.equal(result.status,200);
  const saved=a.db.docs.get('sai_waitlist_kr/test@example.com');
  assert.equal(saved.ring_color,ring_color);assert.equal(saved.ring_color_label,label);
  assert.equal(saved.dropdown_selections.ring_color,label);
  const slack=a.calls.find(c=>c.url?.includes('slack'));
  assert(slack.body.blocks[1].text.text.includes(`• *선호 반지 색상:* ${label}`));
 }
 for(const ring_color of [undefined,'','blue','toString']) {
  const a=app();assert.equal((await a.submit({...payload('ko'),survey_version:'2026-10-27-color',ring_color})).status,400);
  assert.equal(a.db.docs.size,0);assert.equal(a.calls.length,0);
 }
});

test('Japanese signup includes chosen color in Slack notification',async()=>{
 const a=app();assert.equal((await a.submit({...payload('ja'),survey_version:'2026-10-27-color',ring_color:'rose_gold'})).status,200);
 const slack=a.calls.find(c=>c.url?.includes('slack'));
 assert(slack.body.blocks[1].text.text.includes('선호 반지 색상:* 로즈골드'));
});


for (const [gender, label] of [['male','남성'],['female','여성']]) {
 test(`gender ${gender} persists and appears in Slack for both languages`, async()=>{
  for(const language of ['ko','ja']) {
   const a=app();
   const result=await a.submit({...payload(language),survey_version:'2026-11-12-gender',ring_color:'silver',gender});
   assert.equal(result.status,200);
   const saved=a.db.docs.get(`sai_waitlist_${language==='ja'?'jp':'kr'}/test@example.com`);
   assert.equal(saved.gender,gender);assert.equal(saved.gender_label,label);assert.equal(saved.dropdown_selections.gender,label);
   const slack=a.calls.find(c=>c.url?.includes('slack'));
   assert(slack.body.blocks[1].text.text.includes(`• *성별:* ${label}`));
  }
 });
}
test('new survey rejects missing and invalid gender without writes or external calls',async()=>{
 for(const gender of [undefined,null,'','other','toString',{},[]]){
  const a=app();assert.equal((await a.submit({...payload('ko'),survey_version:'2026-11-12-gender',ring_color:'gold',gender})).status,400);
  assert.equal(a.db.docs.size,0);assert.equal(a.calls.length,0);
 }
});
test('gender update retains one welcome email and updates existing applicant',async()=>{
 const a=app();await a.submit(payload('ko'));
 await a.submit({...payload('ko'),survey_version:'2026-11-12-gender',ring_color:'gold',gender:'female'});
 assert.equal(a.db.docs.get('sai_waitlist_kr/test@example.com').gender,'female');
 assert.equal(a.calls.filter(c=>c.url?.includes('brevo')).length,1);
 const slack=a.calls.filter(c=>c.url?.includes('slack')).at(-1);
 assert(slack.body.blocks[1].text.text.includes('기존 신청자 정보 업데이트'));
 assert(slack.body.blocks[1].text.text.includes('성별:* 여성'));
});

for (const url of ['/ja/?utm_source=instagram', '/?lang=ja&utm_source=instagram']) test(`single Korean landing redirects legacy language URL ${url}`,async()=>{const a=app({country:'JP'});const r=await a.entry(url);assert.equal(r.status,301);assert.equal(r.headers.Location,'/?utm_source=instagram');});

test('Korean showcase choice reaches Brevo only for the first submission',async()=>{
  for (const value of [true,false,undefined,'true']) {
    const a=app();
    const result=await a.submit({...payload('ko'),showcase_email:value});
    assert.equal(result.status,200);
    await a.submit({...payload('ko'),showcase_email:true});
    const mails=a.calls.filter(c=>c.url?.includes('brevo'));
    assert.equal(mails.length,1);
    const active=Date.now()<Date.parse('2027-01-01T00:00:00+09:00');
    assert.equal(mails[0].body.templateId,value!==false && active ? 3 : 2);
  }
});

test('unmodified homepage sends the seasonal welcome once',async()=>{
  for(const [extra,invite] of [[{},true],[{showcase_email:false},false],[{welcome_request:'other'},true]]){
    const a=app();
    const form={...payload('ko'),...extra};
    assert.equal((await a.submit(form)).status,200);
    await a.submit(form);
    const mails=a.calls.filter(c=>c.url?.includes('brevo'));
    assert.equal(mails.length,1);
    assert.equal(mails[0].body.templateId,invite && Date.now()<Date.parse('2027-01-01T00:00:00+09:00') ? 3 : 2);
    const job=a.db.docs.get(welcome.OUTBOX+'/'+welcome.welcomeId(form.email));
    assert.equal(job.showcase_opt_in,undefined);
  }
});
