---
name: TerminateJobObject
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Forcibly closes all processes in a job object at once.
  All child processes are included.
why_use: >-
  Used when you want to reliably close a whole group of child processes. The way to solve with a job
  the problem of child processes being left behind when only the parent is closed.
related: [CreateJobObjectW, AssignProcessToJobObject, TerminateProcess]
pitfalls:
  - "The closing is forced — the processes get no time for cleanup (closing files, saving data). If they can be asked to close normally, that should be done first."
  - "This API succeeding does not mean the processes have actually closed — it only issued the order to close. To be sure, wait on the process handles with WaitForSingleObject."
keywords: [job object, terminate, kill, close process, close as a group]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateJobObject(
  HANDLE hJob,
  UINT   uExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the job. Must include `JOB_OBJECT_TERMINATE` (`0x0008`) access |
| uExitCode | <span class="sal sal-in">[in]</span> | UINT | Value to set as the exit code of the terminated processes. Choose your own (e.g. 1) |

## Values

### Required access rights

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_TERMINATE` | `0x0008` | Right to close all processes in the job |

If you created the job yourself, the handle already includes all access.
If reopened by name (OpenJobObjectW), this access must have been requested.

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this" |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| `UINT` | 32-bit unsigned integer. The same size as DWORD |
| **Job object** | A Windows object for grouping a set of processes to limit memory/CPU and close them all at once |
| **Exit code** | The number left behind when a program closes. 0 means it finished normally; another number means something happened |

## Return value

On success `TRUE` (the close order has been issued). On failure `FALSE` —
check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    /* assume processes have been added to the job here */
    if (!TerminateJobObject(hJob, 1))
        printf("terminate fail: %lu\n", GetLastError());
    else
        printf("ordered all processes in the job to close\n");

    CloseHandle(hJob);
    return 0;
}
```
