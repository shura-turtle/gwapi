---
name: NtResumeThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of ResumeThread. It decrements the suspend count; the thread runs again only when it reaches 0.
why_use: >-
  To release a suspended thread. Normally just use ResumeThread.
related: [NtSuspendThread]
pitfalls:
  - "Documented alternative: ResumeThread."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwResumeThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, resume thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtResumeThread(
  HANDLE ThreadHandle,
  PULONG PreviousSuspendCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target thread — obtained from NtOpenThread / OpenThread |
| PreviousSuspendCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Reports the previous suspend count; NULL if you do not need it |

## Values

**[Return value Values →](/gwapi/en/api/ntresumethread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: OpenThread. Access needed: only within the THREAD_* access you requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PULONG` | The address of a ULONG variable — where the result is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
