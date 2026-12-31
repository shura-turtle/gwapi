---
name: Process32FirstW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets the information for the first process in a Toolhelp snapshot.
  Read the rest with Process32NextW.
  The A version is Process32FirstA.
why_use: >-
  The start of the chain for walking through the process list. Used to find a PID by name
  and to display the list.
related: [CreateToolhelp32Snapshot, Process32NextW]
pitfalls:
  - "Before calling, first set pe.dwSize = sizeof(PROCESSENTRY32W). If you forget, the API fails — this is the most common mistake."
  - "szExeFile is only the file name (e.g. notepad.exe), not the full path."
keywords: [process32first, Process32FirstA, toolhelp, process list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Process32FirstW(
  HANDLE            hSnapshot,
  LPPROCESSENTRY32W lppe
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | The handle obtained from `CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)` |
| lppe | <span class="sal sal-inout">[in, out]</span> | LPPROCESSENTRY32W | Struct that receives the process information. `dwSize` must be set before calling |

Important fields — `th32ProcessID` (PID), `th32ParentProcessID` (parent PID), `cntThreads` (thread count), `szExeFile` (exe name), `pcPriClassBase` (priority).

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/en/api/process32firstw/values/)**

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

`TRUE` on success. If there is no process / on failure, `FALSE` + `GetLastError()` — `ERROR_NO_MORE_FILES` (18) when the list is exhausted.

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);          /* do not forget */
if (Process32FirstW(snap, &pe))
    wprintf(L"first: %lu %s\n", pe.th32ProcessID, pe.szExeFile);
CloseHandle(snap);
```


## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057).** `Process32FirstW` is the function that gets the first process in the snapshot, and together with `Process32NextW` it walks through the whole process list. Malware searches this list by name for antivirus, analysis tools, or a target to inject into (e.g. browser, explorer). Because it often stops or avoids running if it finds a security tool, this is also part of anti-analysis.

**Defender view** — Since there is no direct event log, look in EDR API telemetry for an unusual process doing process enumeration. If after enumeration it accesses the target with Sysmon Event ID 10 (ProcessAccess) and creates a thread with Event ID 8 (CreateRemoteThread), that signals an injection chain.

Defense — rather than trying to block process enumeration, configure the EDR to detect the follow-up injection actions.
