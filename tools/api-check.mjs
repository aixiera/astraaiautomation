// Quick contract checks for the qualification rules and the API body guard.
// Run: npm run check:api (also part of tools/review.ps1). No network calls.
import { qualify } from '../src/shared/qualify.js';
import { readJson } from '../api/_lib/meta.js';

let failed = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` → got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};

const base = { clinicType: 'optometry', role: 'owner', locations: '1', province: 'BC' };
eq('owner, optometry, BC → qualified', qualify(base).qualified, true);
eq('manager → qualified', qualify({ ...base, role: 'manager' }).qualified, true);
eq('6+ locations → priority', qualify({ ...base, locations: '6+' }).priority, true);
eq('front-desk staff → not_decision_maker', qualify({ ...base, role: 'staff' }).reason, 'not_decision_maker');
eq('not a clinic → not_a_fit', qualify({ ...base, clinicType: 'none' }).reason, 'not_a_fit');
eq('outside Canada → not_a_fit', qualify({ ...base, province: 'Outside Canada' }).reason, 'not_a_fit');

const req = (body, type = 'application/json') => new Request('http://local/api', { method: 'POST', body, headers: { 'content-type': type } });
eq('valid JSON parses', (await readJson(req('{"a":1}'))).data, { a: 1 });
eq('oversized body → 413', (await readJson(req('x'.repeat(20000)))).error?.status, 413);
eq('HTML body → 415', (await readJson(req('<p>', 'text/html'))).error?.status, 415);
eq('broken JSON → 400', (await readJson(req('{oops'))).error?.status, 400);

console.log(failed ? `API CHECKS FAILED: ${failed}` : 'API CHECKS PASSED');
process.exitCode = failed ? 1 : 0;
