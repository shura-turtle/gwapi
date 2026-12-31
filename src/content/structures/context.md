---
name: CONTEXT
header: winnt.h (Windows.h)
summary: >-
  Thread ရဲ့ CPU register အကုန် (x64 မှာ Rax–R15၊ Rip၊ Rsp စသည်) စုထားတဲ့ struct။
related: [GetThreadContext, SetThreadContext, NtGetContextThread, SuspendThread]
last_updated: "2026-12-31"
---

GetThreadContext/SetThreadContext နဲ့ thread ရပ်ထားတုန်း register ဖတ်/ပြောင်းဖို့ — debugger နဲ့ injection (thread hijack) မှာ အဓိက။

## Definition (C struct အဓိပ္ပာယ်)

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

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `ContextFlags` | DWORD | ဘယ် register အုပ်စု ဖတ်/ရေးမလဲ — CONTEXT_FULL / CONTEXT_CONTROL / CONTEXT_INTEGER စသည်။ မသတ်မှတ်ရင် အလုပ်မလုပ်ဘူး |
| `Rip` | DWORD64 | Instruction pointer — နောက် execute မယ့် address (x86 မှာ Eip) |
| `Rsp` | DWORD64 | Stack pointer (x86 မှာ Esp) |
| `Rax–R15` | DWORD64 | အထွေထွေ register တွေ |
| `EFlags` | DWORD | CPU flag တွေ (zero/carry/trap စသည်) |
| `Dr0–Dr7` | DWORD64 | Hardware breakpoint debug register တွေ |
| `SegCs/SegSs စသည်` | WORD | Segment selector တွေ |

## Pitfalls (သတိထားစရာ)

- ContextFlags အရင် သတ်မှတ်ရတယ် — မဟုတ်ရင် register တွေ အမှိုက် တန်ဖိုး ဖြစ်နေမယ်။
- Struct က alignment လိုတယ် — stack ပေါ်မှာ _aligned_malloc ဒါမှမဟုတ် CONTEXT_EX သုံး။
- Thread ကို အရင် suspend လုပ်မှ register တွေ တည်ငြိမ်တယ်။
- Rip ကို shellcode ဆီ ညွှန်ပြီး resume လုပ်တာ thread hijack — defender က SetThreadContext ကို စောင့်ကြည့်တယ်။
