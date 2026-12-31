---
name: NtTerminateProcess
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of TerminateProcess. It forcibly closes a process with an exit code. If the handle is (HANDLE)-1, it terminates itself.
why_use: >-
  When you want to bypass Win32. Normally you should just use TerminateProcess / ExitProcess.
related: [NtTerminateThread, NtClose]
pitfalls:
  - "Documented alternative: TerminateProcess."
  - "Because it is a forced termination, the target gets no time to clean up."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwTerminateProcess is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, terminate process]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtTerminateProcess(
  HANDLE   ProcessHandle,
  NTSTATUS ExitStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to terminate |
| ExitStatus | <span class="sal sal-in">[in]</span> | NTSTATUS | Value recorded as the exit code |

## Values

**[Return value Values →](/gwapi/en/api/ntterminateprocess/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Obtained from: OpenProcess / CreateProcessW (NtOpenProcess on the NT side). Access needed: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |

## Malicious usage

**Attacker view** — The NT version of TerminateProcess — the same killing of security tools, called directly to evade user-mode hooks (T1106). Terminating its own process is also used as anti-analysis.

**Defender view** — The kernel still sees process termination — PROCESS_TERMINATE access in Sysmon 10 and EDR tamper events. Changing the API path does not evade kernel telemetry.

Defense — rely on kernel-level telemetry and alert on terminate access requested against security processes.
