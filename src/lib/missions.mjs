// gwapi Games — Missions. Hands-on: attach to game.exe (PID 4141), read and
// change its memory. Checker is dynamic (lesson-checker semantics: any
// variable names / styles), and the simulation really applies the calls:
// handles carry rights, wrong rights -> GetLastError 5, writes change the
// memory cells the UI shows (mirrored into winapi_shim.wasm cells).
import { analyzeCode, checkRequirements } from './lesson-checker.mjs';

export const TARGET = {
  name: 'game.exe', pid: 4141,
  processes: [
    { pid: 4, name: 'System' },
    { pid: 812, name: 'explorer.exe' },
    { pid: 4141, name: 'game.exe' },
    { pid: 5200, name: 'notepad.exe' },
  ],
  // addr -> cell. 0x401030 is read-only until VirtualProtectEx.
  cells: [
    { addr: 0x401000, label: 'HP', value: 100 },
    { addr: 0x401004, label: 'Ammo', value: 30 },
    { addr: 0x401008, label: 'Coins', value: 500 },
    { addr: 0x40100c, label: 'Name', value: 'PLAYER1' },
    { addr: 0x401030, label: 'Score 🔒', value: 0, locked: true },
  ],
};
export const hex = (n) => '0x' + (Number(n) >>> 0).toString(16).toUpperCase();

const R = (id, points, kind, opts, label, hint, critical = false) =>
  ({ id, points, kind, ...opts, label, hint, critical });
// custom requirement: test(ctx, sim) -> true | false | detail string
const C = (id, points, test, label, hint, critical = false) =>
  ({ id, points, kind: 'custom', test, label, hint, critical });

const VM_READ = 0x0010, VM_WRITE = 0x0020, VM_OP = 0x0008, CREATE_THREAD = 0x0002, QUERY = 0x0400;

const attachReqs = (rights, pts = [20, 15, 15]) => [
  R('attach', pts[0], 'argValue', { names: ['OpenProcess'], arg: 2, values: [4141] },
    ['PID 4141 ကို attach လုပ်တယ်', 'Attach to PID 4141'],
    ['OpenProcess(rights, FALSE, 4141)', 'OpenProcess(rights, FALSE, 4141)'], true),
  R('rights', pts[1], 'argBits', { names: ['OpenProcess'], arg: 0, bits: rights },
    ['Access rights မှန်တယ်', 'Correct access rights'],
    ['လိုတဲ့ rights ပဲ တောင်း။', 'Ask only for the rights you need.'], true),
  R('stored', pts[2], 'stored', { names: ['OpenProcess'], types: ['HANDLE', 'auto'] },
    ['Handle ကို သိမ်းထားတယ်', 'Handle is stored'],
    ['HANDLE h = OpenProcess(...);', 'HANDLE h = OpenProcess(...);'], true),
];
const checkedReq = (pts = 10) => R('checked', pts, 'checked', { names: ['OpenProcess'] },
  ['NULL စစ်တယ်', 'NULL check'], ['if (!h) { ... }', 'if (!h) { ... }']);
const closeReq = (pts = 10) => R('closed', pts, 'closed', { names: ['OpenProcess'] },
  ['CloseHandle လုပ်တယ်', 'CloseHandle at the end'],
  ['CloseHandle(h);', 'CloseHandle(h);']);
const simReq = (id, pts, test, label, hint) => C(id, pts, test, label, hint, true);

export const MISSIONS = [
  {
    id: 'attach-4141', level: 'easy', icon: '🎯',
    title: ['Process 4141 ကို attach လုပ်', 'Attach to process 4141'],
    goal: ['game.exe (PID 4141) ကို PROCESS_VM_READ | PROCESS_QUERY_INFORMATION နဲ့ ဖွင့်၊ စစ်၊ ပိတ်။',
      'Open game.exe (PID 4141) with PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, check, close.'],
    starter: `int main() {\n    // TODO: OpenProcess နဲ့ PID 4141 ကို attach လုပ်\n    // TODO: attach to PID 4141 with OpenProcess\n\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, 4141);\n    if (!h) {\n        printf("failed: %lu\\n", GetLastError());\n        return 1;\n    }\n    printf("attached!\\n");\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [...attachReqs(VM_READ | QUERY, [30, 25, 20]), checkedReq(15), closeReq(10)],
  },
  {
    id: 'read-hp', level: 'easy', icon: '👀',
    title: ['HP ကို ဖတ်', 'Read the HP'],
    goal: ['0x401000 က HP (int) ကို ReadProcessMemory နဲ့ ဖတ်။',
      'Read HP (int) at 0x401000 with ReadProcessMemory.'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_READ, FALSE, 4141);\n    if (!h) return 1;\n    int hp = 0;\n    // TODO: 0x401000 ကို hp ထဲ ဖတ်\n    // TODO: read 0x401000 into hp\n\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_READ, FALSE, 4141);\n    if (!h) return 1;\n    int hp = 0;\n    SIZE_T got = 0;\n    ReadProcessMemory(h, (LPCVOID)0x401000, &hp, sizeof(hp), &got);\n    printf("HP = %d\\n", hp);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_READ, [15, 15, 10]),
      R('read', 20, 'call', { names: ['ReadProcessMemory'] },
        ['ReadProcessMemory ခေါ်တယ်', 'ReadProcessMemory called'],
        ['ReadProcessMemory(h, addr, &hp, sizeof(hp), &got);', 'ReadProcessMemory(h, addr, &hp, sizeof(hp), &got);'], true),
      R('addr', 15, 'argValue', { names: ['ReadProcessMemory'], arg: 1, values: [0x401000] },
        ['Address 0x401000', 'Address 0x401000'], ['(LPCVOID)0x401000', '(LPCVOID)0x401000'], true),
      R('buf', 10, 'argAddress', { names: ['ReadProcessMemory'], arg: 2 },
        ['&variable ထဲ ဖတ်တယ်', 'Reads into &variable'], ['&hp', '&hp']),
      simReq('sim-read', 15, (ctx, sim) => sim.reads.some((r) => r.addr === 0x401000 && r.value === 100) && 'HP = 100',
        ['HP 100 တကယ် ဖတ်ရတယ်', 'Actually read HP = 100'],
        ['Rights မှာ PROCESS_VM_READ ပါရမယ်။', 'Rights must include PROCESS_VM_READ.']),
    ],
  },
  {
    id: 'change-hp', level: 'easy', icon: '❤️',
    title: ['HP ကို 999 ပြောင်း', 'Change HP to 999'],
    goal: ['0x401000 က HP ကို 100 → 999 ပြောင်း။ WriteProcessMemory သုံး။',
      'Change HP at 0x401000 from 100 to 999. Use WriteProcessMemory.'],
    starter: `int main() {\n    // TODO: VM_READ | VM_WRITE | VM_OPERATION နဲ့ attach\n    // TODO: attach with VM_READ | VM_WRITE | VM_OPERATION\n    // TODO: 999 ကို 0x401000 ထဲ ရေး\n    // TODO: write 999 to 0x401000\n\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) return 1;\n    int hp = 999;\n    SIZE_T written = 0;\n    WriteProcessMemory(h, (LPVOID)0x401000, &hp, sizeof(hp), &written);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_WRITE | VM_OP, [15, 20, 10]),
      R('write', 15, 'call', { names: ['WriteProcessMemory'] },
        ['WriteProcessMemory ခေါ်တယ်', 'WriteProcessMemory called'],
        ['WriteProcessMemory(h, addr, &hp, sizeof(hp), &written);', 'WriteProcessMemory(h, addr, &hp, sizeof(hp), &written);'], true),
      R('addr', 10, 'argValue', { names: ['WriteProcessMemory'], arg: 1, values: [0x401000] },
        ['Address 0x401000', 'Address 0x401000'], ['(LPVOID)0x401000', '(LPVOID)0x401000'], true),
      simReq('sim-hp', 20, (ctx, sim) => sim.cell(0x401000) === 999 && 'HP: 100 → 999',
        ['HP 999 ဖြစ်သွားတယ်', 'HP is now 999'],
        ['int hp = 999; ပြီးရင် &hp ရေး။ Rights: VM_WRITE | VM_OPERATION။',
          'int hp = 999; then write &hp. Rights: VM_WRITE | VM_OPERATION.']),
      closeReq(10),
    ],
  },
  {
    id: 'change-ammo-coins', level: 'easy', icon: '🪙',
    title: ['Ammo + Coins ပြောင်း', 'Change Ammo + Coins'],
    goal: ['Ammo (0x401004) → 999၊ Coins (0x401008) → 77777။',
      'Ammo (0x401004) → 999, Coins (0x401008) → 77777.'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) return 1;\n    // TODO: ammo 999, coins 77777 ရေး\n    // TODO: write ammo 999, coins 77777\n\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) return 1;\n    int ammo = 999;\n    int coins = 77777;\n    WriteProcessMemory(h, (LPVOID)0x401004, &ammo, sizeof(ammo), NULL);\n    WriteProcessMemory(h, (LPVOID)0x401008, &coins, sizeof(coins), NULL);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_WRITE | VM_OP, [10, 15, 10]),
      simReq('sim-ammo', 25, (ctx, sim) => sim.cell(0x401004) === 999 && 'Ammo: 30 → 999',
        ['Ammo 999', 'Ammo is 999'], ['0x401004 ထဲ 999 ရေး။', 'Write 999 to 0x401004.']),
      simReq('sim-coins', 25, (ctx, sim) => sim.cell(0x401008) === 77777 && 'Coins: 500 → 77777',
        ['Coins 77777', 'Coins are 77777'], ['0x401008 ထဲ 77777 ရေး။', 'Write 77777 to 0x401008.']),
      closeReq(15),
    ],
  },
  {
    id: 'write-name', level: 'intermediate', icon: '✏️',
    title: ['နာမည်ပြောင်း: BROO', 'Rename to BROO'],
    goal: ['0x40100C က နာမည် "PLAYER1" ကို "BROO" ပြောင်း။',
      'Change the name at 0x40100C from "PLAYER1" to "BROO".'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) return 1;\n    // TODO: "BROO" ကို 0x40100C ထဲ ရေး (null အပါအဝင်)\n    // TODO: write "BROO" to 0x40100C (include the null)\n\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) return 1;\n    char name[] = "BROO";\n    WriteProcessMemory(h, (LPVOID)0x40100C, name, sizeof(name), NULL);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_WRITE | VM_OP, [10, 15, 10]),
      R('addr', 15, 'argValue', { names: ['WriteProcessMemory'], arg: 1, values: [0x40100c] },
        ['Address 0x40100C', 'Address 0x40100C'], ['(LPVOID)0x40100C', '(LPVOID)0x40100C'], true),
      simReq('sim-name', 35, (ctx, sim) => sim.cell(0x40100c) === 'BROO' && 'Name: PLAYER1 → BROO',
        ['နာမည် BROO ဖြစ်သွားတယ်', 'Name is now BROO'],
        ['char name[] = "BROO"; WriteProcessMemory(h, addr, name, sizeof(name), NULL);',
          'char name[] = "BROO"; WriteProcessMemory(h, addr, name, sizeof(name), NULL);']),
      closeReq(15),
    ],
  },
  {
    id: 'fix-error5', level: 'intermediate', icon: '🚫',
    title: ['Error 5 ပြင်', 'Fix error 5'],
    goal: ['Code က PROCESS_ALL_ACCESS တောင်းလို့ error 5 (ACCESS_DENIED) ရနေတယ်။ Rights လျှော့ပြီး HP ဖတ်။',
      'This code asks PROCESS_ALL_ACCESS and gets error 5 (ACCESS_DENIED). Reduce the rights, read HP.'],
    starter: `int main() {\n    // BUG: rights များလွန်းလို့ error 5\n    // BUG: too many rights -> error 5\n    HANDLE h = OpenProcess(PROCESS_ALL_ACCESS, FALSE, 4141);\n    if (!h) {\n        printf("error %lu\\n", GetLastError());\n        return 1;\n    }\n    int hp = 0;\n    ReadProcessMemory(h, (LPCVOID)0x401000, &hp, sizeof(hp), NULL);\n    printf("HP = %d\\n", hp);\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, 4141);\n    if (!h) {\n        printf("error %lu\\n", GetLastError());\n        return 1;\n    }\n    int hp = 0;\n    ReadProcessMemory(h, (LPCVOID)0x401000, &hp, sizeof(hp), NULL);\n    printf("HP = %d\\n", hp);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_READ, [15, 15, 10]),
      C('no-all', 25, (ctx) => {
        const c = ctx.calls.find((x) => x.name === 'OpenProcess');
        const v = c && c.args[0] ? ctx.eval(c.args[0]) : null;
        return v?.kind === 'number' && (v.value & 0x1fffff) !== 0x1fffff && hex(v.value);
      }, ['PROCESS_ALL_ACCESS မတောင်းဘူး', 'No PROCESS_ALL_ACCESS'],
        ['PROCESS_VM_READ | PROCESS_QUERY_INFORMATION ပဲ တောင်း။',
          'Ask only PROCESS_VM_READ | PROCESS_QUERY_INFORMATION.'], true),
      simReq('sim-read', 25, (ctx, sim) => sim.reads.some((r) => r.addr === 0x401000) && 'HP read OK, no error 5',
        ['Error 5 မရှိဘဲ HP ဖတ်ရတယ်', 'HP read OK, no error 5'],
        ['Rights လျှော့မှ attach ရမယ်။', 'Attach only works with fewer rights.']),
      closeReq(10),
    ],
    protected: true,
  },
  {
    id: 'find-pid', level: 'intermediate', icon: '🔎',
    title: ['နာမည်နဲ့ PID ရှာ', 'Find PID by name'],
    goal: ['PID မသိဘူး။ "game.exe" ကို Toolhelp snapshot နဲ့ ရှာပြီး attach လုပ်။',
      'You do not know the PID. Find "game.exe" with a Toolhelp snapshot, then attach.'],
    starter: `int main() {\n    // TODO: CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)\n    // TODO: Process32FirstW / Process32NextW နဲ့ "game.exe" ရှာ\n    // TODO: loop Process32FirstW / Process32NextW for "game.exe"\n    // TODO: pe.th32ProcessID နဲ့ attach\n    // TODO: attach with pe.th32ProcessID\n\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);\n    PROCESSENTRY32W pe = { sizeof(pe) };\n    DWORD pid = 0;\n    if (Process32FirstW(snap, &pe)) {\n        do {\n            if (_wcsicmp(pe.szExeFile, L"game.exe") == 0) {\n                pid = pe.th32ProcessID;\n                break;\n            }\n        } while (Process32NextW(snap, &pe));\n    }\n    CloseHandle(snap);\n    HANDLE h = OpenProcess(PROCESS_VM_READ, FALSE, pid);\n    if (!h) return 1;\n    printf("game.exe pid = %lu\\n", pid);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      R('snap', 20, 'call', { names: ['CreateToolhelp32Snapshot'] },
        ['Snapshot ယူတယ်', 'Snapshot taken'],
        ['CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)', 'CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)'], true),
      R('loop', 20, 'call', { names: ['Process32NextW', 'Process32Next'] },
        ['Process32NextW loop', 'Process32NextW loop'],
        ['Process32FirstW ပြီးရင် Process32NextW loop။', 'Process32FirstW, then Process32NextW loop.'], true),
      C('name-match', 20, (ctx) => ctx.tokens.some((t) => t.type === 'string' && /game\.exe/i.test(t.value)) && '"game.exe"',
        ['"game.exe" နဲ့ တိုက်တယ်', 'Matches "game.exe"'],
        ['_wcsicmp(pe.szExeFile, L"game.exe") == 0', '_wcsicmp(pe.szExeFile, L"game.exe") == 0'], true),
      C('pid-field', 15, (ctx) => ctx.tokens.some((t) => t.value === 'th32ProcessID') && 'pe.th32ProcessID',
        ['th32ProcessID သုံးတယ်', 'Uses th32ProcessID'],
        ['pid = pe.th32ProcessID;', 'pid = pe.th32ProcessID;'], true),
      simReq('sim-found', 25, (ctx, sim) => sim.foundPid === 4141 && sim.attachedPid === 4141 && 'game.exe → PID 4141 → attached',
        ['PID 4141 တွေ့ပြီး attach ရတယ်', 'Found PID 4141 and attached'],
        ['တွေ့တဲ့ pid variable ကို OpenProcess ထဲ ထည့်။', 'Pass the found pid variable to OpenProcess.']),
    ],
  },
  {
    id: 'alloc-write', level: 'intermediate', icon: '📦',
    title: ['Alloc + ရေး', 'Allocate + write'],
    goal: ['game.exe ထဲ 64 bytes VirtualAllocEx လုပ်၊ အဲဒီနေရာ 1337 ရေး။',
      'VirtualAllocEx 64 bytes inside game.exe, write 1337 there.'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, 4141);\n    if (!h) return 1;\n    // TODO: VirtualAllocEx 64 bytes, ပြီးရင် 1337 ရေး\n    // TODO: VirtualAllocEx 64 bytes, then write 1337\n\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, 4141);\n    if (!h) return 1;\n    LPVOID mem = VirtualAllocEx(h, NULL, 64, MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);\n    if (!mem) return 1;\n    int value = 1337;\n    WriteProcessMemory(h, mem, &value, sizeof(value), NULL);\n    printf("wrote 1337 at %p\\n", mem);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_OP | VM_WRITE, [10, 15, 10]),
      R('alloc', 20, 'stored', { names: ['VirtualAllocEx'] },
        ['Alloc address ကို သိမ်းတယ်', 'Alloc address stored'],
        ['LPVOID mem = VirtualAllocEx(...);', 'LPVOID mem = VirtualAllocEx(...);'], true),
      R('size', 10, 'argSize', { names: ['VirtualAllocEx'], arg: 2, min: 64 },
        ['64 bytes အနည်းဆုံး', 'At least 64 bytes'], ['size = 64', 'size = 64']),
      simReq('sim-alloc', 25, (ctx, sim) => sim.allocs.some((a) => a.value === 1337) && 'alloc → 1337',
        ['Alloc နေရာ 1337 ရေးပြီးပြီ', '1337 written into the alloc'],
        ['WriteProcessMemory(h, mem, &value, ...) — mem က alloc address။',
          'WriteProcessMemory(h, mem, &value, ...) — mem is the alloc address.']),
      closeReq(10),
    ],
  },
  {
    id: 'protect-write', level: 'advanced', icon: '🔓',
    title: ['Locked Score ဖွင့်ရေး', 'Unlock + write Score'],
    goal: ['Score (0x401030) က read-only။ VirtualProtectEx နဲ့ PAGE_READWRITE လုပ်၊ 5000 ရေး။',
      'Score (0x401030) is read-only. VirtualProtectEx to PAGE_READWRITE, write 5000.'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, 4141);\n    if (!h) return 1;\n    // TODO: VirtualProtectEx 0x401030 -> PAGE_READWRITE\n    // TODO: 5000 ရေး\n    // TODO: write 5000\n\n    CloseHandle(h);\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, 4141);\n    if (!h) return 1;\n    DWORD oldProtect = 0;\n    VirtualProtectEx(h, (LPVOID)0x401030, 4, PAGE_READWRITE, &oldProtect);\n    int score = 5000;\n    WriteProcessMemory(h, (LPVOID)0x401030, &score, sizeof(score), NULL);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_OP | VM_WRITE, [10, 15, 10]),
      R('protect', 20, 'argBits', { names: ['VirtualProtectEx'], arg: 3, bits: 0x04 },
        ['PAGE_READWRITE', 'PAGE_READWRITE'],
        ['VirtualProtectEx(h, addr, 4, PAGE_READWRITE, &old);', 'VirtualProtectEx(h, addr, 4, PAGE_READWRITE, &old);'], true),
      R('order', 10, 'order', { sequence: [['VirtualProtectEx'], ['WriteProcessMemory']] },
        ['Protect အရင်၊ write နောက်', 'Protect first, then write'],
        ['အစီအစဉ် မမှားနဲ့။', 'Order matters.']),
      simReq('sim-score', 25, (ctx, sim) => sim.cell(0x401030) === 5000 && 'Score: 0 → 5000',
        ['Score 5000', 'Score is 5000'],
        ['Protect မလုပ်ဘဲ ရေးရင် error 5။', 'Writing without protect = error 5.']),
      closeReq(10),
    ],
  },
  {
    id: 'remote-thread', level: 'advanced', icon: '🧵',
    title: ['Remote thread chain', 'Remote thread chain'],
    goal: ['Alloc → "gwapi" ရေး → CreateRemoteThread။ Defender က Sysmon 8 မြင်မယ်။',
      'Alloc → write "gwapi" → CreateRemoteThread. Defender sees Sysmon 8.'],
    starter: `int main() {\n    // TODO: rights: VM_OPERATION | VM_WRITE | CREATE_THREAD\n    // TODO: alloc, "gwapi" ရေး, CreateRemoteThread\n\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE | PROCESS_CREATE_THREAD, FALSE, 4141);\n    if (!h) return 1;\n    LPVOID mem = VirtualAllocEx(h, NULL, 64, MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);\n    char msg[] = "gwapi";\n    WriteProcessMemory(h, mem, msg, sizeof(msg), NULL);\n    HANDLE th = CreateRemoteThread(h, NULL, 0, (LPTHREAD_START_ROUTINE)mem, NULL, 0, NULL);\n    if (th) CloseHandle(th);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_OP | VM_WRITE | CREATE_THREAD, [10, 20, 10]),
      R('order', 20, 'order', { sequence: [['VirtualAllocEx'], ['WriteProcessMemory'], ['CreateRemoteThread']] },
        ['Chain အစီအစဉ် မှန်တယ်', 'Chain order correct'],
        ['Alloc → Write → CreateRemoteThread', 'Alloc → Write → CreateRemoteThread'], true),
      simReq('sim-thread', 25, (ctx, sim) => sim.remoteThread && sim.allocs.some((a) => a.value === 'gwapi') && 'thread started at alloc',
        ['Remote thread စပြီးပြီ', 'Remote thread started'],
        ['CreateRemoteThread(h, NULL, 0, (LPTHREAD_START_ROUTINE)mem, NULL, 0, NULL)',
          'CreateRemoteThread(h, NULL, 0, (LPTHREAD_START_ROUTINE)mem, NULL, 0, NULL)']),
      closeReq(15),
    ],
  },
  {
    id: 'clean-exit', level: 'advanced', icon: '🧹',
    title: ['Handle leak ရှင်း', 'Fix the handle leak'],
    goal: ['Code က handle ပိတ်ဖို့ မေ့နေတယ်၊ error လည်း မစစ်ဘူး။ HP 999 ပြောင်း၊ error စစ်၊ handle အကုန် ပိတ်။',
      'This code leaks the handle and never checks errors. Set HP 999, check errors, close everything.'],
    starter: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    int hp = 999;\n    WriteProcessMemory(h, (LPVOID)0x401000, &hp, sizeof(hp), NULL);\n    // BUG: error မစစ်၊ CloseHandle မရှိ\n    // BUG: no error check, no CloseHandle\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE h = OpenProcess(PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, 4141);\n    if (!h) {\n        printf("error %lu\\n", GetLastError());\n        return 1;\n    }\n    int hp = 999;\n    if (!WriteProcessMemory(h, (LPVOID)0x401000, &hp, sizeof(hp), NULL)) {\n        printf("write error %lu\\n", GetLastError());\n        CloseHandle(h);\n        return 1;\n    }\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      ...attachReqs(VM_WRITE | VM_OP, [10, 10, 10]),
      checkedReq(15),
      R('err', 15, 'errorAfter', { names: ['OpenProcess', 'WriteProcessMemory'] },
        ['GetLastError စစ်တယ်', 'GetLastError checked'],
        ['printf("error %lu", GetLastError());', 'printf("error %lu", GetLastError());']),
      simReq('sim-hp', 20, (ctx, sim) => sim.cell(0x401000) === 999 && 'HP: 100 → 999',
        ['HP 999', 'HP is 999'], ['999 ကို 0x401000 ထဲ ရေး။', 'Write 999 to 0x401000.']),
      C('no-leak', 20, (ctx, sim) => sim.openHandles === 0 && sim.everOpened && '0 handles open',
        ['Handle leak မရှိဘူး', 'No handle leak'],
        ['CloseHandle(h); — လမ်းတိုင်းမှာ ပိတ်။', 'CloseHandle(h); — on every path.'], true),
    ],
  },
  {
    id: 'boss', level: 'advanced', icon: '👑',
    title: ['BOSS: အကုန်လုပ်', 'BOSS: do it all'],
    goal: ['"game.exe" PID ရှာ → attach → HP 9999၊ နာမည် BROO၊ Coins 77777 → handle ပိတ်။',
      'Find "game.exe" PID → attach → HP 9999, name BROO, Coins 77777 → close handle.'],
    starter: `int main() {\n    // TODO: snapshot နဲ့ game.exe PID ရှာ\n    // TODO: find game.exe PID with a snapshot\n    // TODO: attach, HP 9999, name BROO, coins 77777, close\n\n    return 0;\n}\n`,
    solution: `int main() {\n    HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);\n    PROCESSENTRY32W pe = { sizeof(pe) };\n    DWORD pid = 0;\n    if (Process32FirstW(snap, &pe)) {\n        do {\n            if (_wcsicmp(pe.szExeFile, L"game.exe") == 0) { pid = pe.th32ProcessID; break; }\n        } while (Process32NextW(snap, &pe));\n    }\n    CloseHandle(snap);\n    HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_VM_WRITE | PROCESS_VM_OPERATION, FALSE, pid);\n    if (!h) return 1;\n    int hp = 9999;\n    int coins = 77777;\n    char name[] = "BROO";\n    WriteProcessMemory(h, (LPVOID)0x401000, &hp, sizeof(hp), NULL);\n    WriteProcessMemory(h, (LPVOID)0x401008, &coins, sizeof(coins), NULL);\n    WriteProcessMemory(h, (LPVOID)0x40100C, name, sizeof(name), NULL);\n    CloseHandle(h);\n    return 0;\n}\n`,
    requirements: [
      R('snap', 10, 'call', { names: ['CreateToolhelp32Snapshot'] },
        ['Snapshot', 'Snapshot'], ['CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)', 'CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)'], true),
      C('name-match', 10, (ctx) => ctx.tokens.some((t) => t.type === 'string' && /game\.exe/i.test(t.value)) && '"game.exe"',
        ['"game.exe" တိုက်တယ်', 'Matches "game.exe"'], ['_wcsicmp(pe.szExeFile, L"game.exe")', '_wcsicmp(pe.szExeFile, L"game.exe")'], true),
      simReq('sim-found', 15, (ctx, sim) => sim.attachedPid === 4141 && 'attached PID 4141',
        ['PID 4141 attach ရတယ်', 'Attached to PID 4141'],
        ['တွေ့တဲ့ pid နဲ့ attach။', 'Attach with the found pid.']),
      simReq('sim-hp', 20, (ctx, sim) => sim.cell(0x401000) === 9999 && 'HP: 100 → 9999',
        ['HP 9999', 'HP is 9999'], ['9999 → 0x401000', '9999 → 0x401000']),
      simReq('sim-coins', 15, (ctx, sim) => sim.cell(0x401008) === 77777 && 'Coins: 500 → 77777',
        ['Coins 77777', 'Coins are 77777'], ['77777 → 0x401008', '77777 → 0x401008']),
      simReq('sim-name', 15, (ctx, sim) => sim.cell(0x40100c) === 'BROO' && 'Name: PLAYER1 → BROO',
        ['နာမည် BROO', 'Name is BROO'], ['"BROO" → 0x40100C', '"BROO" → 0x40100C']),
      C('no-leak', 15, (ctx, sim) => sim.openHandles === 0 && sim.everOpened && '0 handles open',
        ['Handle အကုန် ပိတ်တယ်', 'All handles closed'],
        ['snap + h နှစ်ခုလုံး CloseHandle။', 'CloseHandle both snap and h.'], true),
    ],
  },
];

// ------------------------------------------------------------- simulation
export function simulate(mission, code) {
  const ctx = analyzeCode(code);
  const cells = new Map(TARGET.cells.map((c) => [c.addr, { ...c }]));
  const sim = {
    log: [], reads: [], allocs: [], handles: new Map(), // var -> {pid,rights,closed,kind}
    lastError: 0, foundPid: null, attachedPid: null, remoteThread: false,
    everOpened: false, unlocked: new Set(),
    cell: (addr) => cells.get(addr)?.value,
    cells: [...cells.values()],
    get openHandles() { return [...this.handles.values()].filter((h) => !h.closed).length; },
  };
  const env = new Map(); // var -> number|string
  const resolve = (toks) => {
    if (!toks) return null;
    const v = ctx.eval(toks);
    if (v?.kind === 'number' || v?.kind === 'string') return v.value;
    if (v?.kind === 'address') {
      if (env.has(v.name)) return env.get(v.name);
      const d = ctx.vars.get(v.name);
      return d?.numericValue ?? d?.stringValue ?? null;
    }
    if (v?.name) {
      if (env.has(v.name)) return env.get(v.name);
      const d = ctx.vars.get(v.name);
      if (d?.numericValue != null) return d.numericValue;
      if (d?.stringValue != null) return d.stringValue;
      // member access pe.th32ProcessID / pe.szExeFile
      const ids = toks.filter((t) => t.type === 'id').map((t) => t.value);
      if (ids.includes('th32ProcessID') && sim.foundPid) return sim.foundPid;
      if (ids.includes('szExeFile')) return 'game.exe';
    }
    // string literal anywhere in the arg (char name[] = "BROO" handled via vars)
    const s = toks.find((t) => t.type === 'string');
    if (s) return s.value;
    return null;
  };
  const handleOf = (toks) => {
    const ids = (toks || []).filter((t) => t.type === 'id').map((t) => t.value);
    for (const id of ids) if (sim.handles.has(id)) return { name: id, ...sim.handles.get(id) };
    return null;
  };
  const log = (text, kind = '') => sim.log.push({ text, kind });
  let nextHandle = 0x104, nextAlloc = 0x500000;

  for (const call of ctx.calls) {
    const name = call.name;
    const arg = (i) => resolve(call.args[i]);
    if (name === 'OpenProcess') {
      const rights = (arg(0) ?? 0) >>> 0;
      let pid = arg(2);
      if ((!pid || pid === 0) && sim.foundPid) pid = sim.foundPid;
      const proc = TARGET.processes.find((p) => p.pid === pid);
      const tooMuch = mission.protected && (rights & 0x1fffff) === 0x1fffff;
      if (!proc || pid === 4 || tooMuch || rights === 0) {
        sim.lastError = !proc ? 87 : 5;
        log(`OpenProcess(${hex(rights)}, FALSE, ${pid ?? '?'}) = NULL  GetLastError=${sim.lastError}` +
          (tooMuch ? '  ← rights များလွန်းတယ် / too many rights' : ''), 'err');
        if (call.assignedVar) sim.handles.set(call.assignedVar, { pid, rights, closed: true, failed: true });
      } else {
        sim.lastError = 0; sim.attachedPid = pid; sim.everOpened = true;
        const hv = nextHandle; nextHandle += 4;
        if (call.assignedVar) sim.handles.set(call.assignedVar, { pid, rights, closed: false, value: hv });
        log(`OpenProcess(${hex(rights)}, FALSE, ${pid}) = ${hex(hv)}  ✔ attached to ${proc.name}`);
      }
    } else if (name === 'CreateToolhelp32Snapshot') {
      sim.everOpened = true;
      if (call.assignedVar) sim.handles.set(call.assignedVar, { kind: 'snap', closed: false, value: nextHandle += 4 });
      log(`CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0) = ${hex(nextHandle)}`);
      log('  processes: ' + TARGET.processes.map((p) => `${p.name} (${p.pid})`).join(' · '), 'dim');
    } else if (['Process32FirstW', 'Process32First', 'Process32NextW', 'Process32Next'].includes(name)) {
      const wantsGame = ctx.tokens.some((t) => t.type === 'string' && /game\.exe/i.test(t.value));
      if (wantsGame && ctx.tokens.some((t) => t.value === 'th32ProcessID')) sim.foundPid = TARGET.pid;
      log(`${name}(snap, &pe) = TRUE` + (sim.foundPid ? `  → game.exe pid = 4141` : ''), sim.foundPid ? '' : 'dim');
    } else if (name === 'ReadProcessMemory') {
      const h = handleOf(call.args[0]); const addr = arg(1);
      if (!h || h.closed || h.failed) { sim.lastError = 6; log(`ReadProcessMemory(...) = FALSE  GetLastError=6 (bad handle)`, 'err'); }
      else if (!(h.rights & VM_READ)) { sim.lastError = 5; log(`ReadProcessMemory(h, ${hex(addr ?? 0)}, ...) = FALSE  GetLastError=5 — PROCESS_VM_READ လိုတယ် / needed`, 'err'); }
      else {
        const cell = cells.get(addr);
        const value = cell ? cell.value : 0;
        sim.reads.push({ addr, value });
        const buf = ctx.eval(call.args[2] || []);
        if (buf?.kind === 'address') env.set(buf.name, value);
        sim.lastError = 0;
        log(`ReadProcessMemory(h, ${hex(addr)}, &buf, ${arg(3) ?? 4}) = TRUE  → ${cell ? cell.label + ' = ' + value : value}`);
      }
    } else if (name === 'WriteProcessMemory') {
      const h = handleOf(call.args[0]); const addr = arg(1); const value = arg(2);
      if (!h || h.closed || h.failed) { sim.lastError = 6; log(`WriteProcessMemory(...) = FALSE  GetLastError=6 (bad handle)`, 'err'); }
      else if (!((h.rights & VM_WRITE) && (h.rights & VM_OP))) {
        sim.lastError = 5;
        log(`WriteProcessMemory(h, ${hex(addr ?? 0)}, ...) = FALSE  GetLastError=5 — VM_WRITE | VM_OPERATION လိုတယ် / needed`, 'err');
      } else {
        const alloc = sim.allocs.find((a) => a.addr === addr);
        const cell = cells.get(addr);
        if (alloc) {
          alloc.value = value; sim.lastError = 0;
          log(`WriteProcessMemory(h, ${hex(addr)}, ${JSON.stringify(value)}) = TRUE  → alloc = ${JSON.stringify(value)}`);
        } else if (cell && cell.locked && !sim.unlocked.has(addr)) {
          sim.lastError = 5;
          log(`WriteProcessMemory(h, ${hex(addr)}, ...) = FALSE  GetLastError=5 — page က read-only 🔒 VirtualProtectEx အရင်လုပ် / first`, 'err');
        } else if (cell) {
          const old = cell.value; cell.value = value; cell.changed = true; sim.lastError = 0;
          log(`WriteProcessMemory(h, ${hex(addr)}, ${JSON.stringify(value)}) = TRUE  → ${cell.label}: ${old} → ${value} 🎉`);
        } else {
          sim.lastError = 299;
          log(`WriteProcessMemory(h, ${hex(addr ?? 0)}, ...) = FALSE  GetLastError=299 (bad address)`, 'err');
        }
      }
    } else if (name === 'VirtualAllocEx') {
      const h = handleOf(call.args[0]); const size = arg(2) ?? 0;
      if (!h || h.closed || h.failed) { sim.lastError = 6; log(`VirtualAllocEx(...) = NULL  GetLastError=6`, 'err'); }
      else if (!(h.rights & VM_OP)) { sim.lastError = 5; log(`VirtualAllocEx(...) = NULL  GetLastError=5 — PROCESS_VM_OPERATION လိုတယ် / needed`, 'err'); }
      else {
        const addr = nextAlloc; nextAlloc += 0x10000;
        sim.allocs.push({ addr, size, value: null, varName: call.assignedVar });
        if (call.assignedVar) env.set(call.assignedVar, addr);
        sim.lastError = 0;
        log(`VirtualAllocEx(h, NULL, ${size}, MEM_COMMIT|MEM_RESERVE, ...) = ${hex(addr)}`);
      }
    } else if (name === 'VirtualProtectEx') {
      const h = handleOf(call.args[0]); const addr = arg(1); const prot = arg(3) ?? 0;
      if (!h || h.closed || h.failed) { sim.lastError = 6; log(`VirtualProtectEx(...) = FALSE  GetLastError=6`, 'err'); }
      else if (!(h.rights & VM_OP)) { sim.lastError = 5; log(`VirtualProtectEx(...) = FALSE  GetLastError=5 — PROCESS_VM_OPERATION လိုတယ် / needed`, 'err'); }
      else {
        if (prot & 0x04) sim.unlocked.add(addr);
        sim.lastError = 0;
        log(`VirtualProtectEx(h, ${hex(addr ?? 0)}, ${arg(2) ?? 4}, ${hex(prot)}, &old) = TRUE  🔓 unlocked`);
      }
    } else if (name === 'CreateRemoteThread') {
      const h = handleOf(call.args[0]); const start = arg(3);
      if (!h || h.closed || h.failed) { sim.lastError = 6; log(`CreateRemoteThread(...) = NULL  GetLastError=6`, 'err'); }
      else if (!(h.rights & CREATE_THREAD)) { sim.lastError = 5; log(`CreateRemoteThread(...) = NULL  GetLastError=5 — PROCESS_CREATE_THREAD လိုတယ် / needed`, 'err'); }
      else {
        sim.remoteThread = true; sim.everOpened = true; sim.lastError = 0;
        if (call.assignedVar) sim.handles.set(call.assignedVar, { kind: 'thread', closed: false, value: nextHandle += 4 });
        log(`CreateRemoteThread(h, NULL, 0, ${hex(start ?? 0)}, ...) = ${hex(nextHandle)}  🧵`);
        log('  🛡 Defender: Sysmon Event 8 (CreateRemoteThread)', 'dim');
      }
    } else if (name === 'CloseHandle') {
      const h = handleOf(call.args[0]);
      if (!h || h.closed) { sim.lastError = 6; log(`CloseHandle(${h?.name ?? '?'}) = FALSE  GetLastError=6`, 'err'); }
      else {
        sim.handles.get(h.name).closed = true; sim.lastError = 0;
        log(`CloseHandle(${h.name}) = TRUE`);
      }
    } else if (name === 'GetLastError') {
      log(`GetLastError() = ${sim.lastError}`, 'dim');
    }
  }
  sim.cells = [...cells.values()];
  return { ctx, sim };
}

export function checkMission(missionOrId, code) {
  const mission = typeof missionOrId === 'string'
    ? MISSIONS.find((m) => m.id === missionOrId) : missionOrId;
  if (!mission) throw new Error('unknown mission: ' + missionOrId);
  const { ctx, sim } = simulate(mission, code);
  const standard = mission.requirements.filter((r) => r.kind !== 'custom');
  const stdResults = new Map(checkRequirements(ctx, standard).results.map((r) => [r.id, r]));
  const results = mission.requirements.map((r) => {
    if (r.kind !== 'custom') return stdResults.get(r.id);
    let res;
    try { res = r.test(ctx, sim); } catch { res = false; }
    const ok = !!res;
    return { id: r.id, ok, detail: typeof res === 'string' ? res : '',
      points: r.points, earned: ok ? r.points : 0, critical: !!r.critical,
      label: r.label, hint: r.hint };
  });
  const max = results.reduce((s, r) => s + r.points, 0);
  const score = max ? Math.round(100 * results.reduce((s, r) => s + r.earned, 0) / max) : 0;
  const criticalOk = results.every((r) => !r.critical || r.ok);
  const passed = score >= 80 && criticalOk;
  const stars = !passed ? 0 : score >= 100 ? 3 : score >= 90 ? 2 : 1;
  return { mission, ctx, sim, results, score, max, passed, stars,
    missing: results.filter((r) => !r.ok) };
}
