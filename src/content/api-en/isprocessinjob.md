---
name: IsProcessInJob
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether a process is in a job object. A job object is a Windows
  facility for limiting/controlling a group of processes together.
why_use: >-
  Use it to check whether your program is running in a sandbox/container, or whether a process
  is already in a job before putting it into one.
related: [CreateJobObjectW, AssignProcessToJobObject, QueryInformationJobObject]
pitfalls:
  - "The return value only says 'success/failure'. The answer 'is in a job' is in the Result variable — do not confuse the two."
keywords: [job object, sandbox, process, in job]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsProcessInJob(
  HANDLE ProcessHandle,
  HANDLE JobHandle,
  PBOOL  Result
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the process to check. Must include `PROCESS_QUERY_INFORMATION` (`0x0400`) or `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access |
| JobHandle | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Handle to the job to check (needs `JOB_OBJECT_QUERY` `0x0004` access). Passing `NULL` asks "is it in any job at all?" |
| Result | <span class="sal sal-in">[in]</span> | PBOOL | Address of the BOOL variable the answer is written into. `TRUE` if in the job, `FALSE` if not |

## Values

### Two ways to pass JobHandle

| Value passed | Meaning |
|---|---|
| A real job handle | Checks "is it in this exact job?" |
| `NULL` (`0`) | Checks "is it in any job at all?" Use this to tell whether you are in a sandbox |

### Required access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Permission to query process information (or the limited `0x1000`) |
| `JOB_OBJECT_QUERY` | `0x0004` | Permission to query job information. Needed when JobHandle is not NULL |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the object itself — a number that says "I will use this" |
| `BOOL` | True/false value. `TRUE` = true, `FALSE` = false |
| `PBOOL` | Address of a BOOL variable. The API writes the answer into it |
| **Job object** | A Windows facility for grouping processes to limit memory/CPU and close them together. The basis of sandboxes and containers |
| **NULL** | The value 0, meaning nothing / not provided |

## Return value

`TRUE` if the check succeeded — but that does not mean "it is in a job".
The real answer is in `*Result`. On failure, `FALSE` — check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    BOOL inJob = FALSE;
    if (!IsProcessInJob(GetCurrentProcess(), NULL, &inJob)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf(inJob ? "in some job\n"
                 : "not in a job\n");
    return 0;
}
```
