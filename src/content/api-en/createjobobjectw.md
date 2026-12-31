---
name: CreateJobObjectW
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Creates a new job object. A job object is the Windows object for
  limiting/controlling a group of processes together. The W is the
  Unicode version.
why_use: >-
  The first step for sandboxes, containers, and controlling groups of
  child processes. Create the job, set limits with
  SetInformationJobObject, add processes with AssignProcessToJobObject —
  those three steps are the usual pattern.
related: [SetInformationJobObject, AssignProcessToJobObject, OpenJobObjectW, TerminateJobObject]
pitfalls:
  - "If a job with that name already exists, it does not create a new one; it returns a handle to the existing job. GetLastError will be ERROR_ALREADY_EXISTS (183) — that is not a failure."
  - "When all job handles are closed, the job disappears. If JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE is set, the processes inside are all terminated too."
keywords: [job object, sandbox, create job]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateJobObjectW(
  LPSECURITY_ATTRIBUTES lpJobAttributes,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpJobAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security settings and whether the handle is passed to child processes. Normally `NULL` (default security, not inherited) |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The job's name. `NULL` means an unnamed job — usable only inside your own program. Named, other programs can open it with OpenJobObjectW |

## Values

**[All JOB_OBJECT_* access rights on a job handle, standard rights values →](/gwapi/en/api/createjobobjectw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this" |
| `LPCWSTR` | Address of a Unicode (wide char) string. A string that cannot be changed |
| `LPSECURITY_ATTRIBUTES` | Address of a security-settings struct. NULL if not needed |
| **Job object** | A Windows object for grouping processes to limit memory/CPU and terminate them together. The basis of sandboxes and containers |
| **Access rights** | The permissions requested when taking a handle. You cannot do more than you requested |
| **NULL** | The value 0, meaning "nothing / not supplied" |

## Return value

A job handle on success. If a job with the same name already exists, a handle is still returned, but `GetLastError()` will be `ERROR_ALREADY_EXISTS` (183). `NULL` on failure — check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);   /* unnamed job */
    if (!hJob) { printf("fail: %lu\n", GetLastError()); return 1; }

    /* here, set limits with SetInformationJobObject and
       add processes with AssignProcessToJobObject */
    printf("job created\n");
    CloseHandle(hJob);
    return 0;
}
```
