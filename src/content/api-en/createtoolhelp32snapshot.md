---
name: CreateToolhelp32Snapshot
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Takes a snapshot (a photograph) of the list of processes/threads/modules.
  You then walk through that snapshot one entry at a time with
  Process32FirstW/NextW, Module32FirstW/NextW, and so on.
why_use: >-
  The easiest way to list all running processes.
  Tools that look up a PID by name use this.
related: [Process32FirstW, Process32NextW, Module32FirstW, Module32NextW, EnumProcesses]
pitfalls:
  - "The snapshot is only the moment it was taken. Processes that start or die while you are reading it will not be in the snapshot, or may still be in it."
  - "On failure it returns INVALID_HANDLE_VALUE, not NULL. Don't mix that up when checking."
  - "A module snapshot (TH32CS_SNAPMODULE) is for a single process only, and th32ProcessID must hold that PID. When looking at a 32-bit process from 64-bit, add TH32CS_SNAPMODULE32 as well. If it fails with ERROR_BAD_LENGTH (24), call it again."
  - "Close it with CloseHandle() when you are done."
keywords: [toolhelp, snapshot, process list, th32cs]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateToolhelp32Snapshot(
  DWORD dwFlags,
  DWORD th32ProcessID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Which list to snapshot. `TH32CS_SNAPPROCESS` = all processes, `TH32CS_SNAPMODULE` = modules, `TH32CS_SNAPTHREAD` = threads. Can be combined with `\|` |
| th32ProcessID | <span class="sal sal-in">[in]</span> | DWORD | Target PID for a module/heap snapshot. For a process snapshot pass `0` (it is ignored); for modules, `0` means your own process |

## Values

**[dwFlags (TH32CS_*) Values →](/gwapi/en/api/createtoolhelp32snapshot/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `HANDLE` | A handle given out by Windows. It is not the file/process itself — it is a number that says "I will use this thing". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |

## Return value

On success, a snapshot handle. On failure, `INVALID_HANDLE_VALUE` + `GetLastError()`.

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);
if (Process32FirstW(snap, &pe)) {
    do {
        wprintf(L"%5lu  %s\n", pe.th32ProcessID, pe.szExeFile);
    } while (Process32NextW(snap, &pe));
}
CloseHandle(snap);
```


## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057).** Because `CreateToolhelp32Snapshot` can capture the list of running processes, threads, and modules in one go, malware uses it a lot at the very start to check what is present on the machine. From this snapshot it can tell whether antivirus / EDR processes are present, whether sandbox tools are running, and whether there is a suitable target process to inject into. This is the reconnaissance stage, looking at the environment before the attack begins.

**Defender view** — Taking a snapshot does not itself produce an event log entry, but in EDR API telemetry you can see an unusual process repeatedly taking the process list. If that is followed by Sysmon Event ID 10 (ProcessAccess) accessing another process, it should raise more suspicion.

Defense — Enable EDR behavior detection and alert on injection activity that follows process enumeration.
