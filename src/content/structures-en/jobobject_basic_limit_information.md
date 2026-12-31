---
name: JOBOBJECT_BASIC_LIMIT_INFORMATION
header: winnt.h (Windows.h)
summary: >-
  Job object limits (process count, memory, CPU time) — passed to SetInformationJobObject.
related: [SetInformationJobObject, QueryInformationJobObject, CreateJobObjectW, AssignProcessToJobObject]
last_updated: "2026-12-31"
---

Used with the JobObjectBasicLimitInformation class. LimitFlags picks which limits apply.

## Definition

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

## Fields

| Field | Type | Meaning |
|---|---|---|
| `PerProcessUserTimeLimit / PerJobUserTimeLimit` | LARGE_INTEGER | CPU time limits (100ns units) |
| `LimitFlags` | DWORD | Bits like JOB_OBJECT_LIMIT_ACTIVE_PROCESS |
| `ActiveProcessLimit` | DWORD | Max processes in the job |
| `Affinity` | ULONG_PTR | CPU affinity mask |
| `PriorityClass` | DWORD | Priority for processes in the job |

## Pitfalls

- For memory limits use JOBOBJECT_EXTENDED_LIMIT_INFORMATION (has ProcessMemoryLimit/JobMemoryLimit).
- JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE kills all processes when the handle closes — used by sandboxes.
