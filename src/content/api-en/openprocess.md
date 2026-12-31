---
name: OpenProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gets a handle for working with another process. A process is a running program.
  If you want to read another program's memory, open its threads, or close it,
  you first get a handle with this API.
why_use: >-
  Debuggers, injectors, cheats, antivirus, and things like Task Manager all start here.
  To get the handle you also have to ask at the same time "what permissions do I want" —
  that is called <b>process access rights</b>.
related: [ReadProcessMemory, NtQueryInformationProcess, process-access]
pitfalls:
  - "Always asking for PROCESS_ALL_ACCESS is a bad habit. Asking only for the access you need makes success more likely, and antivirus is less suspicious of it."
keywords: [process, handle, access, pid, open process, access rights]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenProcess(
  DWORD dwDesiredAccess,
  BOOL  bInheritHandle,
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What permissions you are requesting. E.g. `PROCESS_VM_READ` = permission to read memory, `PROCESS_ALL_ACCESS` = ask for everything (do not ask if you do not need it; it often fails) |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass this handle on to a child process you spawn. Normally `FALSE` |
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | PID number of the process to open |

## Values

**[dwDesiredAccess (PROCESS_*), Standard rights Values →](/gwapi/en/api/openprocess/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

A handle on success, `NULL` on failure. The most common reason for failure — Windows does not grant the requested access (`ERROR_ACCESS_DENIED` 5). Check whether you are running as admin and whether the target is a protected process.

## Example

```c
HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
                       FALSE, pid);
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... ReadProcessMemory(h, ...) ... */
CloseHandle(h);
```

## Malicious usage

**Attacker view** — This is the first step of most process injection — DLL injection (MITRE ATT&CK T1055.001), APC injection (T1055.004), and thread hijacking (T1055.003) all first open the target process with access such as reading/writing memory and creating threads. In LSASS credential dumping (T1003.001), too, opening LSASS with VM_READ is the starting point.

**Defender view** — Sysmon Event ID 10 (ProcessAccess) records which source process opened which target with what GrantedAccess. An unknown process opening LSASS with access like 0x1010 / 0x1410, or asking for PROCESS_ALL_ACCESS to explorer / svchost, is suspicious. The ETW Threat Intelligence provider can also see process access from kernel level.

Defense — alert on Sysmon Event 10 for LSASS and sensitive processes, and enable Protected Process Light (PPL) for LSASS.
