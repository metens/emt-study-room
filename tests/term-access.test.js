import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gate} from '../proxy.js';
const origin = 'https://example.test';
const winter = Date.parse('2027-01-10T00:00:00Z');
const spring = Date.parse('2027-03-30T00:00:00Z');
const winterEnd = Date.parse('2027-03-22T07:00:00Z');
const w = '1234ABCD1234ABCD', s = '5678ABCD5678ABCD';
const makeTerm = (id, code, start, end) => ({id,label:id === 'w' ? 'Winter 2027' : 'Spring 2027',start,end,digest:createHash('sha256').update(code).digest('hex')});
const cfg = JSON.stringify({key:'ab'.repeat(32), terms:[makeTerm('w',w,'2026-12-13T08:00:00Z','2027-03-22T07:00:00Z'),makeTerm('s',s,'2027-03-29T07:00:00Z','2027-06-14T07:00:00Z')]});
process.env.EMT_CLASS_ACCESS = cfg;
const get = (path, now=winter, headers={}, method='GET') => gate(new Request(origin+path,{method,headers}),now);
const login = (code,now=winter,ret='/',from=origin) => gate(new Request(origin+'/class-access',{method:'POST',headers:{origin:from},body:new URLSearchParams({code,return:ret})}),now);
test('home has the approved access prompt, no demo code or secret', async () => {
 const r = await get('/'); const t = await r.text();
 assert.match(t,/Enter your term code/); assert.doesNotMatch(t,/WINTER27|1234ABCD/);
 assert.match(r.headers.get('cache-control'),/no-store/);
});
test('unauthenticated resource requests and forged cookies cannot access source assets',async () => {
 for (const path of ['/resources/chapters/anatomy.pdf','/diagrams/course-slides/anatomy-1.webp','/resources/pathophysiology/figure.webp','/data.js']) {
   assert.equal((await get(path)).status,401);
   assert.equal((await get(path,winter,{cookie:'__Host-emt-class='+'a'.repeat(64)},'HEAD')).status,401);
 }
});
test('correct code grants a term-scoped session; wrong, cross-origin and demo inputs are denied', async () => {
 assert.equal((await login('WINTER27')).status,401);
 assert.equal((await login(w,winter,'/','https://elsewhere.test')).status,400);
 const r = await login('1234-ABCD-1234-ABCD',winter,'/#vitals');
 assert.equal(r.status,303); assert.equal(r.headers.get('location'),'/#vitals');
 const cookie = r.headers.get('set-cookie');
 for (const flag of ['HttpOnly','Secure','SameSite=Lax','Mon, 22 Mar 2027 07:00:00 GMT']) assert.ok(cookie.includes(flag));
 const res = await get('/resources/chapters/anatomy.pdf',winter,{cookie:cookie.split(';')[0]});
 assert.equal(res.headers.get('x-middleware-next'),'1');
 for (const attempt of ['//elsewhere.test','/.//elsewhere.test','/\\elsewhere.test']) assert.equal((await login(w,winter,attempt)).headers.get('location'),'/');
});
test('winter code and session expire at cutoff and are not valid in spring',async () => {
 const cookie = (await login(w)).headers.get('set-cookie').split(';')[0];
 assert.equal((await get('/data.js',winterEnd,{cookie})).status,403);
 assert.match(await (await get('/',winterEnd)).text(), /access has ended/);
 assert.equal((await login(w,spring)).status,401);
 assert.equal((await get('/data.js',spring,{cookie})).status,401);
 assert.equal((await login(s,spring)).status,303);
});
test('missing or invalid settings fail closed',async () => {
 process.env.EMT_CLASS_ACCESS = '{}';
 try {assert.equal((await get('/resources/chapters/anatomy.pdf')).status,503);}
 finally {process.env.EMT_CLASS_ACCESS = cfg;}
});

test('real same-origin navigation can omit Origin without opening cross-site submissions', async () => {
 const r = await get('/');
 assert.equal(r.headers.get('referrer-policy'),'same-origin');
 for (const [originHeader, site, expected] of [
   ['null','same-origin',303], [null,'same-origin',303],
   ['null','cross-site',400], ['https://elsewhere.test','same-origin',400],
   [null,null,400], [origin,'cross-site',400]
 ]) {
   const headers = {};
   if (originHeader) headers.origin = originHeader;
   if (site) headers['sec-fetch-site'] = site;
   const request = new Request(origin+'/class-access',{method:'POST',headers,body:new URLSearchParams({code:w})});
   assert.equal((await gate(request,winter)).status, expected);
 }
});
