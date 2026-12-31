---
name: NtQueryInformationThread
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  Queries a thread's internal information — start address, TEB address, thread state, etc.
why_use: >-
  Mainly used to check thread start addresses (injection detection). There is no Win32 equivalent.
related: [NtQueryInformationProcess, NtOpenThread]
pitfalls:
  - "Info class numbers grow with each version."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryInformationThread is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, thread information, start address]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationThread(
  HANDLE          ThreadHandle,
  THREADINFOCLASS ThreadInformationClass,
  PVOID           ThreadInformation,
  ULONG           ThreadInformationLength,
  PULONG          ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to query |
| ThreadInformationClass | <span class="sal sal-in">[in]</span> | THREADINFOCLASS | 0 = basic, 9 = start address (ThreadQuerySetWin32StartAddress) |
| ThreadInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer where the answer is placed |
| ThreadInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | The size actually needed; NULL if you do not need it |

## Values

**[ThreadInformationClass Values →](/gwapi/en/api/ntqueryinformationthread/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Obtained from: CreateThread / OpenThread (NtOpenThread on the NT side). Access needed: only within the THREAD_* access you requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `PULONG` | The address of a ULONG variable — where the result is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Buffer** | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match. Check ReturnLength and call again |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
