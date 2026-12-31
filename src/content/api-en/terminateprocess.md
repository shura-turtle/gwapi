---
name: TerminateProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Forcibly shuts down a process. The process gets no chance to prepare —
  no DLL cleanup, no file flush; it dies immediately.
why_use: >-
  Used to kill a hung process, or to stop a child you spawned once it
  runs past its time limit. Treat it as a last resort rather than a
  normal way to close something.
related: [OpenProcess, CreateProcessW, GetExitCodeProcess, TerminateThread]
pitfalls:
  - "This is a forced kill, so data can be lost. To close your own process, ExitProcess is cleaner."
  - "The handle must carry PROCESS_TERMINATE access. You have to request it in OpenProcess."
keywords: [terminate, kill, kill process, close]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateProcess(
  HANDLE hProcess,
  UINT   uExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to kill. Needs `PROCESS_TERMINATE` access |
| uExitCode | <span class="sal sal-in">[in]</span> | UINT | Number recorded as the exit code. You can read it back with GetExitCodeProcess |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_TERMINATE` | `0x0001` | The access you must request in OpenProcess |
| `INFINITE` | `0xFFFFFFFF` | Wait with WaitForSingleObject until it dies |

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hProcess`** — a process handle. Where it comes from: OpenProcess / CreateProcessW (NtOpenProcess on NT). Required access: must include `PROCESS_TERMINATE`.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `UINT` | 32-bit unsigned integer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Access rights** | The permissions you request when you take a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |

## Return value

`TRUE` on success. That still does not guarantee the process is actually dead yet — to be sure, wait with `WaitForSingleObject(hProcess, INFINITE)`. On failure, `FALSE` + `GetLastError()`; insufficient access gives `ERROR_ACCESS_DENIED` (5).

## Example

```c
HANDLE h = OpenProcess(PROCESS_TERMINATE, FALSE, pid);
if (h) {
    TerminateProcess(h, 1);
    WaitForSingleObject(h, 5000);
    CloseHandle(h);
}
```

## Malicious usage

**Attacker view** — Because it forcibly closes another process, attackers use it to shut down antivirus / EDR processes and backup agents (T1489 Service Stop / defense evasion), and ransomware uses it to close database processes so their files unlock.

**Defender view** — Sysmon has no direct terminate event, but Sysmon 10 shows requests for PROCESS_TERMINATE access — especially when a security product is the target. The EDR itself can also record attempts to close it through tamper protection.

Defense — alert on opening security processes with PROCESS_TERMINATE (Sysmon 10) and keep EDR tamper protection on.
