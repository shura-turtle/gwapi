---
name: Process32NextW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets the next process in a Toolhelp snapshot.
  Start with Process32FirstW and call this in a loop to get the whole list.
  The A version is Process32NextA.
why_use: >-
  Used to walk through the whole process list and find the PID of a process
  with a matching name.
related: [CreateToolhelp32Snapshot, Process32FirstW]
pitfalls:
  - "Do not start from Next without calling Process32FirstW. The chain goes First → Next → Next ... in order."
  - "Returning FALSE with ERROR_NO_MORE_FILES (18) means the list is exhausted; it is not a real error."
  - "Once dwSize is set before calling First, you do not need to set it again for the Next calls."
keywords: [process32next, Process32NextA, toolhelp, process list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Process32NextW(
  HANDLE            hSnapshot,
  LPPROCESSENTRY32W lppe
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | The handle obtained from `CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)` |
| lppe | <span class="sal sal-inout">[in, out]</span> | LPPROCESSENTRY32W | Struct that receives the next process's information (`dwSize` must already be set) |

The fields are the same as `Process32FirstW` — `th32ProcessID`, `th32ParentProcessID`, `cntThreads`, `szExeFile`.

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/en/api/process32nextw/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hSnapshot`** — a handle to the object. Where it comes from: the relevant create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Struct** | A layout collecting related pieces of information. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |

## Return value

`TRUE` if there is a next process. `FALSE` + `ERROR_NO_MORE_FILES` (18) when the list is exhausted — that is the normal end.

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);
if (Process32FirstW(snap, &pe)) {
    do {
        if (_wcsicmp(pe.szExeFile, L"notepad.exe") == 0)
            printf("notepad pid = %lu\n", pe.th32ProcessID);
    } while (Process32NextW(snap, &pe));
}
CloseHandle(snap);
```
