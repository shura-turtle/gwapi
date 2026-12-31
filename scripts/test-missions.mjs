// node scripts/test-missions.mjs
import { MISSIONS, checkMission } from '../src/lib/missions.mjs';

let pass = 0, fail = 0;
const t = (name, cond, extra = '') => {
  if (cond) { pass++; console.log('ok  ', name); }
  else { fail++; console.log('FAIL', name, extra); }
};

for (const m of MISSIONS) {
  const sol = checkMission(m, m.solution);
  t(`${m.id} solution passes (${sol.score})`, sol.passed,
    JSON.stringify(sol.missing.map((r) => r.id)));
  const start = checkMission(m, m.starter);
  t(`${m.id} starter fails (${start.score})`, !start.passed);
}

// style variants: different names, hex rights, split declare
const variant = checkMission('change-hp', `
int main() {
    HANDLE proc;
    proc = OpenProcess(0x0038, 0, 4141);
    if (proc == NULL) return 1;
    DWORD newHp = 999;
    WriteProcessMemory(proc, (LPVOID)0x401000, &newHp, 4, NULL);
    CloseHandle(proc);
    return 0;
}`);
t('change-hp variant (hex rights, split declare)', variant.passed,
  JSON.stringify(variant.missing.map((r) => r.id)));

// wrong rights -> error 5, no change
const denied = checkMission('change-hp', `
int main() {
    HANDLE h = OpenProcess(PROCESS_VM_READ, FALSE, 4141);
    int hp = 999;
    WriteProcessMemory(h, (LPVOID)0x401000, &hp, sizeof(hp), NULL);
    CloseHandle(h);
    return 0;
}`);
t('change-hp read-only rights fails', !denied.passed && denied.sim.cell(0x401000) === 100);

// ALL_ACCESS on protected mission fails, reduced rights pass (solution above)
const allAccess = checkMission('fix-error5', MISSIONS.find((m) => m.id === 'fix-error5').starter);
t('fix-error5 starter = error 5', !allAccess.passed &&
  allAccess.sim.log.some((l) => l.text.includes('GetLastError=5')));

// locked cell without protect fails
const locked = checkMission('protect-write', `
int main() {
    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, 4141);
    int score = 5000;
    WriteProcessMemory(h, (LPVOID)0x401030, &score, sizeof(score), NULL);
    CloseHandle(h);
    return 0;
}`);
t('protect-write without protect fails', !locked.passed && locked.sim.cell(0x401030) === 0);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
