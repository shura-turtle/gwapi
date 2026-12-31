---
name: OpenJobObjectW
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Re-opens a named job object by name and gets a handle to it.
  You can also open a job created by another program. The W is the Unicode version.
why_use: >-
  Used when two programs want to share a single job — one
  creates it with a name, the other re-opens it by name and adds processes /
  queries information about it.
related: [CreateJobObjectW, AssignProcessToJobObject, QueryInformationJobObject]
pitfalls:
  - "An unnamed job cannot be opened with this API — it must have been given a name in CreateJobObjectW."
  - "Ask only for the access you need. Asking for JOB_OBJECT_ALL_ACCESS makes failure more likely."
keywords: [job object, open job, named job, open by name]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenJobObjectW(
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  LPCWSTR lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What permissions you are requesting. See the JOB_OBJECT_* table below. Combine them with `\|` |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass this handle on to a child process you spawn. Normally `FALSE` |
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Name of the job to open. Exactly the name given in CreateJobObjectW |

## Values

**[dwDesiredAccess, Standard rights Values →](/gwapi/en/api/openjobobjectw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — it is a number saying "I will use this" |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295) |
| `BOOL` | A true/false value. `TRUE` = true, `FALSE` = false |
| `LPCWSTR` | The address of a Unicode (wide char) string. A string that cannot be changed |
| **Job object** | A Windows object for grouping a set of processes together to limit their memory/CPU and close them all at once |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |

## Return value

A job handle on success. `NULL` on failure — check `GetLastError()`.
`ERROR_FILE_NOT_FOUND` (2) if no job has that name, and
`ERROR_ACCESS_DENIED` (5) if access is refused.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    /* assume another program created it with the name "MyJob" */
    HANDLE hJob = OpenJobObjectW(JOB_OBJECT_QUERY, FALSE, L"MyJob");
    if (!hJob) { printf("open fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_BASIC_ACCOUNTING_INFORMATION acct;
    if (QueryInformationJobObject(hJob,
                                  JobObjectBasicAccountingInformation,
                                  &acct, sizeof(acct), NULL))
        printf("active process = %lu\n", acct.ActiveProcesses);

    CloseHandle(hJob);
    return 0;
}
```
