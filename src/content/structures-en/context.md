---
name: CONTEXT
header: winnt.h (Windows.h)
summary: >-
  Struct holding all of a thread's CPU registers (on x64: Rax–R15, Rip, Rsp, etc.).
related: [GetThreadContext, SetThreadContext, NtGetContextThread, SuspendThread]
last_updated: "2026-12-31"
---

Read/change registers of a suspended thread with GetThreadContext/SetThreadContext — core to debuggers and thread-hijack injection.

## Definition

```c
// x64 ပုံစံ (အတိုချုံး — field အများကြီး ရှိတယ်)
typedef struct _CONTEXT {
  DWORD64 P1Home, P2Home, P3Home, P4Home, P5Home, P6Home;
  DWORD   ContextFlags;   // CONTEXT_FULL စသည် — ဘာဖတ်/ရေးမလဲ
  DWORD   MxCsr;
  WORD    SegCs, SegDs, SegEs, SegFs, SegGs, SegSs;
  DWORD   EFlags;
  DWORD64 Dr0, Dr1, Dr2, Dr3, Dr6, Dr7;   // debug register
  DWORD64 Rax, Rcx, Rdx, Rbx, Rsp, Rbp, Rsi, Rdi;
  DWORD64 R8, R9, R10, R11, R12, R13, R14, R15;
  DWORD64 Rip;            // နောက် execute မယ့် address
  // XMM register တွေ၊ vector register တွေ ဆက်ပါတယ်...
} CONTEXT;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `ContextFlags` | DWORD | Which register groups to read/write — CONTEXT_FULL / CONTEXT_CONTROL / CONTEXT_INTEGER, etc. Required |
| `Rip` | DWORD64 | Instruction pointer — next address to execute (Eip on x86) |
| `Rsp` | DWORD64 | Stack pointer (Esp on x86) |
| `Rax–R15` | DWORD64 | General-purpose registers |
| `EFlags` | DWORD | CPU flags (zero/carry/trap, etc.) |
| `Dr0–Dr7` | DWORD64 | Hardware breakpoint debug registers |
| `SegCs/SegSs စသည်` | WORD | Segment selectors |

## Pitfalls

- Set ContextFlags first — otherwise registers contain garbage.
- The struct needs alignment — use _aligned_malloc or CONTEXT_EX on the stack.
- Suspend the thread first so registers are stable.
- Pointing Rip at shellcode and resuming is thread hijack — defenders watch SetThreadContext.
