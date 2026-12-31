---
name: NtQueueApcThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of QueueUserAPC. It puts a function into a thread's APC queue — it runs only when the thread enters an alertable wait.
why_use: >-
  Used in APC injection research. Normally just use QueueUserAPC.
related: [NtCreateThreadEx]
pitfalls:
  - "Documented alternative: QueueUserAPC."
  - "If the thread never enters an alertable state, the APC will not run — this is the main limitation."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueueApcThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, apc, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueueApcThread(
  HANDLE          ThreadHandle,
  PPS_APC_ROUTINE ApcRoutine,
  PVOID           ApcArgument1,
  PVOID           ApcArgument2,
  PVOID           ApcArgument3
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target thread — obtained from NtOpenThread / OpenThread |
| ApcRoutine | <span class="sal sal-in">[in]</span> | PPS_APC_ROUTINE | Address of the function to run — it must be inside the target process |
| ApcArgument1-3 | <span class="sal sal-in">[in]</span> | PVOID | Three arguments |

## Values

**[Return value Values →](/gwapi/en/api/ntqueueapcthread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: OpenThread. Access needed: only within the THREAD_* access you requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |

## Malicious usage

**Attacker view** — The NT-layer version of QueueUserAPC — the same APC injection (T1055.004), called directly to evade user-mode hooks (T1106). The special user APC variant is increasingly used because it can force a thread to run it without an alertable wait.

**Defender view** — Queuing an APC is still visible at kernel level — ETW Threat Intelligence and EDR kernel callbacks can record it. Sysmon has no direct APC event, so correlate Sysmon 10 (ProcessAccess) with private executable memory in the target.

Defense — collect ETW-TI APC events and alert on them correlated with Sysmon 10 access patterns.
