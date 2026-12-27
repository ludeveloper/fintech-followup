import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {isApprovedForExternalProcessing} from '../src/shared/api/processingGate.ts';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('single source of approval denies processing',()=>assert.equal(isApprovedForExternalProcessing(),false));
test('both API clients fail before network or credential retrieval',()=>{
  for(const path of ['src/shared/api/client.ts','src/shared/api/apiClient.ts']){
    const s=read(path);
    assert.match(s,/import \{ isApprovedForExternalProcessing \} from "\.\/processingGate"/);
    const guard=s.indexOf('if (!isApprovedForExternalProcessing())');
    assert.ok(guard>=0&&guard<s.indexOf('const token ='));
    assert.ok(guard<s.indexOf('await fetch('));
  }
});
test('paused state cannot rehydrate old identity, write token, or show protected dashboard',()=>{
  const provider=read('src/app/providers/AuthProvider.tsx');
  assert.ok(provider.indexOf('if (!isApprovedForExternalProcessing() || typeof window')<provider.indexOf('localStorage.getItem'));
  assert.ok(provider.indexOf('if (!isApprovedForExternalProcessing()) return')<provider.indexOf('localStorage.setItem'));
  const guards=read('src/app/routes/guards.tsx');
  assert.equal((guards.match(/isApprovedForExternalProcessing\(\) && token/g)||[]).length,2);
  const legacy=read('src/shared/utils/auth.ts');
  assert.ok(legacy.indexOf('if (!isApprovedForExternalProcessing() || typeof window')<legacy.indexOf('localStorage.getItem'));
});
test('primary auth form cannot submit and notice identifies independent backend',()=>{
 assert.ok(read('src/features/auth/components/AuthForm.tsx').includes('onSubmit={(event) => event.preventDefault()}'));
 assert.ok(read('src/app/layout/AuthLayout.tsx').includes('/legal-2027.html'));
 assert.ok(read('public/legal-2027.html').includes('case.nodelabs.dev/api'));
});
