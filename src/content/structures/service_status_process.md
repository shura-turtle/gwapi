---
name: SERVICE_STATUS_PROCESS
header: winsvc.h
summary: >-
  SERVICE_STATUS + PID/flags — QueryServiceStatusEx က ဖြည့်ပေးတယ်။
related: [QueryServiceStatusEx, EnumServicesStatusExW]
last_updated: "2026-12-31"
---

Service က ဘယ် process အဖြစ် run နေလဲ သိချင်ရင် ဒါကို သုံး — EnumServicesStatusExW ကလည်း ဒါပဲ ပြန်ပေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SERVICE_STATUS_PROCESS {
  DWORD dwServiceType;
  DWORD dwCurrentState;
  DWORD dwControlsAccepted;
  DWORD dwWin32ExitCode;
  DWORD dwServiceSpecificExitCode;
  DWORD dwCheckPoint;
  DWORD dwWaitHint;
  DWORD dwProcessId;
  DWORD dwServiceFlags;
} SERVICE_STATUS_PROCESS;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwCurrentState` | DWORD | SERVICE_RUNNING စသည် |
| `dwProcessId` | DWORD | Service process ရဲ့ PID — ရပ်နေရင် 0 |
| `dwServiceFlags` | DWORD | SERVICE_RUNS_IN_SYSTEM_PROCESS စသည် |

## Pitfalls (သတိထားစရာ)

- QueryServiceStatusEx ခေါ်ရင် dwInfoLevel က SC_STATUS_PROCESS_INFO ထားရတယ်။
- Shared process service တွေမှာ PID တစ်ခုတည်းကို service အများကြီး မျှသုံးတယ် (svchost)။
