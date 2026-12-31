---
name: JOBOBJECT_BASIC_LIMIT_INFORMATION
header: winnt.h (Windows.h)
summary: >-
  Job object ရဲ့ limit တွေ (process အရေအတွက်၊ memory၊ CPU time) — SetInformationJobObject ကို ပေးရတယ်။
related: [SetInformationJobObject, QueryInformationJobObject, CreateJobObjectW, AssignProcessToJobObject]
last_updated: "2026-12-31"
---

JobObjectBasicLimitInformation class နဲ့ တွဲသုံးတယ်။ LimitFlags မှာ ဘယ် limit တွေ သက်ရောက်မလဲ ရွေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _JOBOBJECT_BASIC_LIMIT_INFORMATION {
  LARGE_INTEGER PerProcessUserTimeLimit;
  LARGE_INTEGER PerJobUserTimeLimit;
  DWORD         LimitFlags;
  SIZE_T        MinimumWorkingSetSize;
  SIZE_T        MaximumWorkingSetSize;
  DWORD         ActiveProcessLimit;
  ULONG_PTR     Affinity;
  DWORD         PriorityClass;
  DWORD         SchedulingClass;
} JOBOBJECT_BASIC_LIMIT_INFORMATION;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `PerProcessUserTimeLimit / PerJobUserTimeLimit` | LARGE_INTEGER | CPU time limit (100ns unit) |
| `LimitFlags` | DWORD | JOB_OBJECT_LIMIT_ACTIVE_PROCESS စတဲ့ bit တွေ |
| `ActiveProcessLimit` | DWORD | Job ထဲ process အများဆုံး အရေအတွက် |
| `Affinity` | ULONG_PTR | CPU affinity mask |
| `PriorityClass` | DWORD | Job ထဲ process တွေရဲ့ priority |

## Pitfalls (သတိထားစရာ)

- Memory limit လိုရင် JOBOBJECT_EXTENDED_LIMIT_INFORMATION ကို သုံးရတယ် (ProcessMemoryLimit/JobMemoryLimit ပါတယ်)။
- JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE က handle ပိတ်ရင် process အားလုံး သတ်ပစ်တယ် — sandbox တွေမှာ သုံးတယ်။
