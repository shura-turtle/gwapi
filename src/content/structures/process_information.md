---
name: PROCESS_INFORMATION
header: processthreadsapi.h (Windows.h)
summary: >-
  Process အသစ်ဆောက်ပြီးရင် ပြန်ရတဲ့ handle နဲ့ ID တွေ စုထားတဲ့ struct။
related: [CreateProcessW, CreateProcessAsUserW, OpenProcess]
last_updated: "2026-12-31"
---

CreateProcessW က ဒီထဲကို process handle၊ thread handle၊ PID၊ TID ရေးပေးတယ်။ Handle နှစ်ခုလုံးကို CloseHandle နဲ့ ပိတ်ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _PROCESS_INFORMATION {
  HANDLE hProcess;
  HANDLE hThread;
  DWORD  dwProcessId;
  DWORD  dwThreadId;
} PROCESS_INFORMATION;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `hProcess` | HANDLE | Process အသစ်ရဲ့ handle |
| `hThread` | HANDLE | Process ရဲ့ main thread handle |
| `dwProcessId` | DWORD | Process ID (PID) |
| `dwThreadId` | DWORD | Main thread ID (TID) |

## Pitfalls (သတိထားစရာ)

- hProcess/hThread ကို မပိတ်ရင် handle leak ဖြစ်တယ် — process ပိတ်သွားလည်း handle ကျန်နေတယ်။
- dwProcessId ကို သုံးပြီးနောက် process သေပြီး PID ပြန်သုံးခံရနိုင်တယ် — handle က ပိုစိတ်ချရတယ်။
