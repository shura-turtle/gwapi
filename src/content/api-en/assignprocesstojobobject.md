---
name: AssignProcessToJobObject
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Puts a process into a job object. Once assigned, that process and all the
  child processes it creates live under the job's limits.
why_use: >-
  The key step for writing a sandbox, controlling/killing a group of child
  processes together, and limiting memory/CPU. The usual pattern is to create
  the process with CREATE_SUSPENDED, assign it to the job, then ResumeThread.
related: [CreateJobObjectW, IsProcessInJob, SetInformationJobObject, TerminateJobObject]
pitfalls:
  - "Once a process is in a job it cannot be taken out. It leaves only when the process exits."
  - "Before Windows 8 a process could be in only one job. Windows 8+ allows nested jobs — but the outer job's limits still cannot be exceeded."
  - "If the job's time limit has already expired, the assignment fails and the process may be terminated as well."
keywords: [job object, sandbox, assign, assign process, nested job]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AssignProcessToJobObject(
  HANDLE hJob,
  HANDLE hProcess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the job. Must have `JOB_OBJECT_ASSIGN_PROCESS` (`0x0001`) access |
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to assign. Must have both `PROCESS_SET_QUOTA` (`0x0100`) and `PROCESS_TERMINATE` (`0x0001`) |

All processes in a job must be in the same session.

## Values

### Required access rights

| Value name | Hex value | On which handle | Meaning |
|---|---|---|---|
| `JOB_OBJECT_ASSIGN_PROCESS` | `0x0001` | hJob | Permission to assign a process to the job |
| `PROCESS_SET_QUOTA` | `0x0100` | hProcess | Permission to set the process's quota (limits) |
| `PROCESS_TERMINATE` | `0x0001` | hProcess | Permission to forcibly terminate the process |

## Terms

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "use this one" |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Job object** | A Windows object for grouping processes to limit memory/CPU and terminate them together |
| **Nested job** | A job inside another job (Windows 8+). The inner job's limits can only be stricter than the outer job's, never looser |
| **Child process** | A new process created by another process. If the parent is in a job, the child automatically joins the job too (unless breakaway is allowed) |

## Return value

`TRUE` on success. `FALSE` on failure — check `GetLastError()`.
Most common causes — the process is already in another job
(before Windows 8), or insufficient access.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    STARTUPINFOW si = { sizeof(si) };
    PROCESS_INFORMATION pi;
    /* create suspended, assign to job, then let it run */
    if (!CreateProcessW(L"C:\\Windows\\System32\\notepad.exe", NULL,
                        NULL, NULL, FALSE, CREATE_SUSPENDED,
                        NULL, NULL, &si, &pi)) {
        printf("create fail: %lu\n", GetLastError());
        return 1;
    }
    if (!AssignProcessToJobObject(hJob, pi.hProcess))
        printf("assign fail: %lu\n", GetLastError());
    ResumeThread(pi.hThread);

    CloseHandle(pi.hThread);
    CloseHandle(pi.hProcess);
    CloseHandle(hJob);
    return 0;
}
```
