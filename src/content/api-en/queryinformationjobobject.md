---
name: QueryInformationJobObject
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Queries a job object's limits and statistics (CPU time, process list,
  etc.). Which kind you are asking for is chosen with an information class.
why_use: >-
  Used when you want to check how much CPU/memory the group of processes in the job has used,
  how many processes remain, and what limits are set.
related: [SetInformationJobObject, CreateJobObjectW, IsProcessInJob]
pitfalls:
  - "For JobObjectBasicProcessIdList the buffer must be large depending on the number of processes. If it is small it returns FALSE + ERROR_MORE_DATA (234) — give a large buffer, or enlarge it and call again."
  - "Passing NULL for hJob queries the job your own process is in. If you are not in a job, it fails."
keywords: [job object, query, accounting, statistics, process list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryInformationJobObject(
  HANDLE             hJob,
  JOBOBJECTINFOCLASS JobObjectInformationClass,
  LPVOID             lpJobObjectInformation,
  DWORD              cbJobObjectInformationLength,
  LPDWORD            lpReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Job handle. It must include `JOB_OBJECT_QUERY` (`0x0004`) access. `NULL` queries the job your own process is in |
| JobObjectInformationClass | <span class="sal sal-in">[in]</span> | JOBOBJECTINFOCLASS | Chooses which kind to query. See the enum table below |
| lpJobObjectInformation | <span class="sal sal-out">[out]</span> | LPVOID | Address of the struct/buffer the answer will be written into. The struct type differs by class |
| cbJobObjectInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer size — just give `sizeof(...)` |
| lpReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Address of the variable that receives the number of bytes actually written. `NULL` if not needed |

## Values

**[JOBOBJECTINFOCLASS enum, JOBOBJECT_BASIC_ACCOUNTING_INFORMATION fields, JOBOBJECT_BASIC_PROCESS_ID_LIST fields Values →](/gwapi/en/api/queryinformationjobobject/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — it is a number saying "I will use this" |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| **Job object** | A Windows object for grouping a set of processes together to limit their memory/CPU and close them all at once |
| **Information class** | A number that selects "what kind of information". The struct you must pass differs by class |
| **Accounting** | Statistics — numbers recording CPU time, I/O amounts, and so on |
| **NULL** | The value 0, meaning nothing / not supplied |

## Return value

On success `TRUE` with the answer in the buffer. On failure `FALSE` —
check `GetLastError()`. `ERROR_MORE_DATA` (234) if the buffer is small.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_BASIC_ACCOUNTING_INFORMATION acct;
    if (!QueryInformationJobObject(hJob,
                                   JobObjectBasicAccountingInformation,
                                   &acct, sizeof(acct), NULL)) {
        printf("query fail: %lu\n", GetLastError());
        return 1;
    }
    printf("active process = %lu, total = %lu\n",
           acct.ActiveProcesses, acct.TotalProcesses);

    CloseHandle(hJob);
    return 0;
}
```
