---
name: SetInformationJobObject
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Sets a job object's limits (memory, CPU, number of processes, UI restrictions,
  etc.). Which kind to set is chosen with an information class.
why_use: >-
  The heart of a sandbox/container — "this process group must not use more than this much memory,
  must not spawn more than this many processes, everything dies when the job closes" are all
  set with this API.
related: [CreateJobObjectW, QueryInformationJobObject, AssignProcessToJobObject]
pitfalls:
  - "The information class and struct must be a matching pair. For example, JobObjectExtendedLimitInformation requires a JOBOBJECT_EXTENDED_LIMIT_INFORMATION struct — pass the wrong one and it returns FALSE."
  - "JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE, PROCESS_MEMORY, JOB_MEMORY, BREAKAWAY_OK and the like cannot be set with the basic limit struct — they need the extended limit struct."
  - "If a flag is not set in LimitFlags, Windows ignores that field. Filling in the value is not enough — the flag must be set too."
keywords: [job object, limit, sandbox, limits, kill on job close]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetInformationJobObject(
  HANDLE             hJob,
  JOBOBJECTINFOCLASS JobObjectInformationClass,
  LPVOID             lpJobObjectInformation,
  DWORD              cbJobObjectInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the job. Must include `JOB_OBJECT_SET_ATTRIBUTES` (`0x0002`) access |
| JobObjectInformationClass | <span class="sal sal-in">[in]</span> | JOBOBJECTINFOCLASS | Chooses which kind to set. See the enum table below |
| lpJobObjectInformation | <span class="sal sal-in">[in]</span> | LPVOID | Address of the struct filled with the settings. The struct type differs per class |
| cbJobObjectInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Size of the struct — just pass `sizeof(...)` |

## Values

**[JOBOBJECTINFOCLASS enum, JOB_OBJECT_LIMIT_*, JOB_OBJECT_UILIMIT_*, EndOfJobTimeAction Values →](/gwapi/en/api/setinformationjobobject/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this" |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Job object** | A Windows object for grouping a set of processes to limit memory/CPU and close them all at once |
| **Information class** | A number that selects "what kind of information". The struct to pass differs per class |
| **LimitFlags** | The set of flags choosing which limits take effect. Without the flag, the field is ignored |
| **Commit memory** | The amount of private memory Windows guarantees for the process |
| **Completion port** | A Windows object like a mailbox that delivers event notifications |

## Return value

On success `TRUE`. On failure `FALSE` — check `GetLastError()`.
A mismatched class/struct pair and insufficient access are the most common causes.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_EXTENDED_LIMIT_INFORMATION info = { 0 };
    /* when the job handle closes, all processes inside die +
       at most 4 processes may exist */
    info.BasicLimitInformation.LimitFlags =
        JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE |
        JOB_OBJECT_LIMIT_ACTIVE_PROCESS;
    info.BasicLimitInformation.ActiveProcessLimit = 4;

    if (!SetInformationJobObject(hJob, JobObjectExtendedLimitInformation,
                                 &info, sizeof(info)))
        printf("set fail: %lu\n", GetLastError());

    /* add a process here with AssignProcessToJobObject */
    CloseHandle(hJob);   /* the contents die because of KILL_ON_JOB_CLOSE */
    return 0;
}
```
