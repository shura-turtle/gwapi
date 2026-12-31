---
name: THREADENTRY32
header: tlhelp32.h
summary: >-
  Toolhelp snapshot ထဲက thread တစ်ခု အချက်အလက် — Thread32First/Next က ဖြည့်ပေးတယ်။
related: [CreateToolhelp32Snapshot, Thread32First, Thread32Next, OpenThread]
last_updated: "2026-12-31"
---

TH32CS_SNAPTHREAD snapshot က စက်တစ်ခုလုံးက thread တွေ ပေးတယ် — ကိုယ်လိုတဲ့ PID နဲ့ စစ်ထုတ်ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagTHREADENTRY32 {
  DWORD dwSize;
  DWORD cntUsage;
  DWORD th32ThreadID;
  DWORD th32OwnerProcessID;
  LONG  tpBasePri;
  LONG  tpDeltaPri;
  DWORD dwFlags;
} THREADENTRY32;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | ခေါ်သူက sizeof ထားရမယ် |
| `th32ThreadID` | DWORD | TID |
| `th32OwnerProcessID` | DWORD | ပိုင်ရှင် process ရဲ့ PID |
| `tpBasePri / tpDeltaPri` | LONG | Base priority / delta |

## Pitfalls (သတိထားစရာ)

- Thread ကို ဖွင့်ဖို့ OpenThread(THREAD_…, FALSE, th32ThreadID) သုံး။
- dwSize မထားရင် Thread32First က ERROR_BAD_LENGTH ပြန်တယ်။
