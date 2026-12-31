---
name: NtTerminateThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of TerminateThread. It forcibly stops a thread.
why_use: >-
  When you want to bypass Win32. Forced stopping can corrupt locks, so use it only as a last resort.
related: [NtTerminateProcess]
pitfalls:
  - "Documented alternative: TerminateThread."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwTerminateThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, terminate thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtTerminateThread(
  HANDLE   ThreadHandle,
  NTSTATUS ExitStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to stop |
| ExitStatus | <span class="sal sal-in">[in]</span> | NTSTATUS | Exit code |

## Values

**[Return value Values →](/gwapi/en/api/ntterminatethread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: CreateThread / OpenThread (NtOpenThread on the NT side). Access needed: only within the THREAD_* access you requested.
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
