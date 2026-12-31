---
name: SERVICE_STATUS
header: winsvc.h
summary: >-
  Service ရဲ့ အခြေအနေ (running/stopped စသည်) — QueryServiceStatus က ဖြည့်ပေးတယ်။
related: [QueryServiceStatus, SetServiceStatus, ControlService]
last_updated: "2026-12-31"
---

Service control handler ကလည်း ဒီ struct နဲ့ SCM ကို အခြေအနေ ပြန်ပြောတယ် (SetServiceStatus)။ PID လိုရင် SERVICE_STATUS_PROCESS ကို သုံး။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SERVICE_STATUS {
  DWORD dwServiceType;
  DWORD dwCurrentState;
  DWORD dwControlsAccepted;
  DWORD dwWin32ExitCode;
  DWORD dwServiceSpecificExitCode;
  DWORD dwCheckPoint;
  DWORD dwWaitHint;
} SERVICE_STATUS;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwServiceType` | DWORD | SERVICE_WIN32_OWN_PROCESS စသည် |
| `dwCurrentState` | DWORD | SERVICE_RUNNING (4) / SERVICE_STOPPED (1) စသည် |
| `dwControlsAccepted` | DWORD | SERVICE_ACCEPT_STOP စတဲ့ bit တွေ |
| `dwWin32ExitCode` | DWORD | ရပ်သွားရင် exit code — NO_ERROR ပုံမှန် |
| `dwCheckPoint / dwWaitHint` | DWORD | Pending အခြေအနေမှာ တိုးတက်မှု / စောင့်ချိန် (ms) |

## Pitfalls (သတိထားစရာ)

- SERVICE_START_PENDING မှာ dwWaitHint ကြာရင် SCM က service ကို fail လို့ သတ်မှတ်တယ် — check point ကို တိုးပေးနေရတယ်။
- dwWin32ExitCode က ERROR_SERVICE_SPECIFIC_ERROR ဆိုရင် အစစ် code က dwServiceSpecificExitCode မှာ။
