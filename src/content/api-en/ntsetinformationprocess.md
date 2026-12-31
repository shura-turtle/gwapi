---
name: NtSetInformationProcess
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The reverse of NtQueryInformationProcess — it sets process information/behavior. For example, detaching a debug port or setting break-on-termination.
why_use: >-
  Used in anti-debug / protection research. Win32 has no direct equivalent.
related: [NtQueryInformationProcess]
pitfalls:
  - "Most info classes require a privilege. New classes are added with each version."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwSetInformationProcess is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, set process information]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationProcess(
  HANDLE           ProcessHandle,
  PROCESSINFOCLASS ProcessInformationClass,
  PVOID            ProcessInformation,
  ULONG            ProcessInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — obtained from NtOpenProcess / OpenProcess |
| ProcessInformationClass | <span class="sal sal-in">[in]</span> | PROCESSINFOCLASS | The number saying what to set |
| ProcessInformation | <span class="sal sal-in">[in]</span> | PVOID | Buffer holding the value to set |
| ProcessInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size |

## Values

**[ProcessInformationClass Values →](/gwapi/en/api/ntsetinformationprocess/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Obtained from: OpenProcess. Access needed: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Buffer** | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match. Check ReturnLength and call again |
