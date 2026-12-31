// Dynamic-checker tests: many valid writing styles must pass, broken
// semantics must fail with the right missing requirement.
// Run: node scripts/test-lesson-checker.mjs
import { LESSONS, checkLesson } from '../src/lib/lesson-checker.mjs';

let pass = 0, fail = 0;
function expect(name, lessonId, code, shouldPass, missingId = null) {
  const r = checkLesson(lessonId, code);
  const okPass = r.passed === shouldPass;
  const okMissing = !missingId || r.missing.some((m) => m.id === missingId);
  if (okPass && okMissing) { pass++; }
  else {
    fail++;
    console.log(`FAIL ${name}: score=${r.score} passed=${r.passed} missing=[${r.missing.map((m) => m.id)}]`);
  }
}

// every reference solution passes at 100
for (const l of LESSONS) {
  const r = checkLesson(l, l.solution);
  if (r.score === 100 && r.passed) pass++;
  else { fail++; console.log(`FAIL solution ${l.id}: ${r.score} missing=${r.missing.map((m) => m.id)}`); }
  // starter code must NOT pass (TODO comments naming APIs do not count)
  const s = checkLesson(l, l.starter);
  if (!s.passed) pass++;
  else { fail++; console.log(`FAIL starter passes ${l.id}: ${s.score}`); }
}

// ---- OpenProcess: style variations all pass
expect('op renamed var + hex rights + ==0', 'easy-openprocess', `
  int main(){ int target = 4242;
    HANDLE xyz = OpenProcess(0x0410, 0, target);
    if (xyz == 0) { DWORD e = GetLastError(); return 1; }
    CloseHandle(xyz); return 0; }`, true);
expect('op split decl/assign + nullptr + reversed rights order', 'easy-openprocess', `
  int main(){ HANDLE hProcess;
    hProcess = OpenProcess(PROCESS_QUERY_INFORMATION|PROCESS_VM_READ, FALSE, 4242);
    if (hProcess == nullptr) { GetLastError(); return 1; }
    CloseHandle(hProcess); return 0; }`, true);
expect('op assignment inside if', 'easy-openprocess', `
  int main(){ HANDLE op;
    if ((op = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, 4242)) == NULL) {
      DWORD err = GetLastError(); return 1; }
    CloseHandle(op); return 0; }`, true);
expect('op rights via variable', 'easy-openprocess', `
  int main(){ DWORD access = PROCESS_VM_READ | PROCESS_QUERY_INFORMATION;
    HANDLE op = OpenProcess(access, FALSE, 4242);
    if (!op) { GetLastError(); return 1; }
    CloseHandle(op); return 0; }`, true);
expect('op ALL_ACCESS passes (with warning)', 'easy-openprocess', `
  int main(){ HANDLE op = OpenProcess(PROCESS_ALL_ACCESS, FALSE, 4242);
    if (!op) { GetLastError(); return 1; }
    CloseHandle(op); return 0; }`, true);
expect('op missing VM_READ fails critical', 'easy-openprocess', `
  int main(){ HANDLE op = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, 4242);
    if (!op) { GetLastError(); return 1; }
    CloseHandle(op); return 0; }`, false, 'rights');
expect('op not stored fails', 'easy-openprocess', `
  int main(){ OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, 4242);
    return 0; }`, false, 'stored');
expect('op in comment does not count', 'easy-openprocess', `
  int main(){ /* HANDLE op = OpenProcess(PROCESS_VM_READ|PROCESS_QUERY_INFORMATION, FALSE, 4242);
    if (!op) GetLastError(); CloseHandle(op); */ return 0; }`, false, 'call');
expect('op wrong handle closed', 'easy-openprocess', `
  int main(){ HANDLE op = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, 4242);
    HANDLE other = OpenProcess(PROCESS_VM_READ, FALSE, 1234);
    if (!op) { GetLastError(); return 1; }
    CloseHandle(other); return 0; }`, true); // op close missing = -10, still >=80, non-critical

// ---- MessageBox variations
expect('msg A variant, DWORD, hex buttons', 'easy-messagebox', `
  int main(){ DWORD answer = MessageBoxA(0, "hi there", "t", 0x41);
    if (answer != IDCANCEL) {} return 0; }`, true);
expect('msg not checked still passes at 80', 'easy-messagebox', `
  int main(){ int r = MessageBoxW(NULL, L"hi", L"t", MB_OKCANCEL); return 0; }`, true);

// ---- CreateFile variations
expect('file hex access + INVALID check via !', 'easy-createfile', `
  int main(){ HANDLE h = CreateFileW(L"x.txt", 0x80000000, 1, 0, 3, 0x80, 0);
    if (h == INVALID_HANDLE_VALUE) return 1;
    CloseHandle(h); return 0; }`, true);

// ---- ReadProcessMemory variations
expect('rpm char buffer, literal size, int got', 'mid-readmemory', `
  int main(){ HANDLE p = OpenProcess(0x10, FALSE, 4242);
    char buf[32]; int n = 0;
    BOOL ok = ReadProcessMemory(p, (void*)0x1000, buf, 16, (SIZE_T*)&n);
    if (ok == FALSE) { CloseHandle(p); return 1; }
    CloseHandle(p); return 0; }`, true);
expect('rpm no &got fails that item', 'mid-readmemory', `
  int main(){ HANDLE p = OpenProcess(PROCESS_VM_READ, FALSE, 4242);
    BYTE buffer[16];
    BOOL ok = ReadProcessMemory(p, (LPCVOID)0x1000, buffer, sizeof(buffer), NULL);
    if (!ok) { CloseHandle(p); return 1; }
    CloseHandle(p); return 0; }`, true, 'out-got');

// ---- Alloc+Write variations
expect('alloc void* + strlen size', 'mid-alloc-write', `
  int main(){ HANDLE h = OpenProcess(PROCESS_VM_WRITE|PROCESS_VM_OPERATION, 0, 4242);
    void* mem = VirtualAllocEx(h, 0, 0x1000, 0x3000, PAGE_READWRITE);
    if (mem == NULL) { CloseHandle(h); return 1; }
    char s[] = "abc"; SIZE_T w;
    WriteProcessMemory(h, mem, s, strlen(s) + 1, &w);
    CloseHandle(h); return 0; }`, true);
expect('alloc wrong order fails order item', 'mid-alloc-write', `
  int main(){ HANDLE h = OpenProcess(PROCESS_VM_WRITE|PROCESS_VM_OPERATION, 0, 4242);
    char s[] = "abc"; SIZE_T w;
    WriteProcessMemory(h, (LPVOID)0x1000, s, sizeof(s), &w);
    LPVOID mem = VirtualAllocEx(h, 0, 4096, MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE);
    if (!mem) {}
    CloseHandle(h); return 0; }`, false, 'order');

// ---- CreateProcess variations
expect('createproc ZeroMemory style', 'mid-createprocess', `
  int main(){ STARTUPINFOW si; ZeroMemory(&si, sizeof(si)); si.cb = sizeof(si);
    PROCESS_INFORMATION pi; ZeroMemory(&pi, sizeof(pi));
    if (!CreateProcessW(L"notepad.exe", NULL, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi)) return 1;
    CloseHandle(pi.hProcess); CloseHandle(pi.hThread); return 0; }`, true);
expect('createproc missing cb fails critical', 'mid-createprocess', `
  int main(){ STARTUPINFOW si = {0};
    PROCESS_INFORMATION pi = {0};
    BOOL ok = CreateProcessW(L"notepad.exe", NULL, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi);
    if (!ok) return 1;
    CloseHandle(pi.hProcess); CloseHandle(pi.hThread); return 0; }`, false, 'si');

// ---- Advanced chain: renamed everything
expect('chain renamed + hex', 'adv-chain', `
  int main(){ HANDLE target = OpenProcess(0x2|0x8|0x20, FALSE, 999);
    if (!target) return 1;
    LPVOID addr = VirtualAllocEx(target, NULL, 4096, 0x3000, 0x40);
    if (!addr) { CloseHandle(target); return 1; }
    char code[] = "x"; SIZE_T n;
    WriteProcessMemory(target, addr, code, sizeof(code), &n);
    HANDLE th = CreateRemoteThread(target, NULL, 0, (LPTHREAD_START_ROUTINE)addr, NULL, 0, NULL);
    CloseHandle(th); CloseHandle(target); return 0; }`, true);

// ---- Token: impersonate alternative
expect('token impersonate path', 'adv-token', `
  int main(){ HANDLE tok;
    BOOL ok = OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY|TOKEN_DUPLICATE, &tok);
    if (!ok) return 1;
    ok = ImpersonateLoggedOnUser(tok);
    if (!ok) { CloseHandle(tok); return 1; }
    RevertToSelf(); CloseHandle(tok); return 0; }`, true);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
