---
name: NtQueryInformationProcess
dll: ntdll.dll
header: winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  An API for querying a process's internal information. Win32 has no API that asks this directly,
  so people use this. For example, a process's PEB address, whether it is being debugged,
  and what its image path is can all be learned this way.
why_use: >-
  Mainly used in reverse engineering, malware analysis, and anti-debug checks.
  'Is a debugger attached to me?' is checked with <code>ProcessDebugPort</code>.
related: [OpenProcess, NtQuerySystemInformation]
pitfalls:
  - "Undocumented: not officially guaranteed by Microsoft. Info class numbers and struct layouts can change between Windows versions. If you use it, check the version first."
keywords: [undocumented, ntdll, peb, debug, process information, anti-debug]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationProcess(
  HANDLE           ProcessHandle,
  PROCESSINFOCLASS ProcessInformationClass,
  PVOID            ProcessInformation,
  ULONG            ProcessInformationLength,
  PULONG           ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to query. Obtained from `OpenProcess`, or `(HANDLE)-1` for yourself |
| ProcessInformationClass | <span class="sal sal-in">[in]</span> | PROCESSINFOCLASS | The number saying what to ask. `0` = basic info, `7` = debug port, `0x1B` = image file name |
| ProcessInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer where the answer is placed. You provide the space |
| ProcessInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Reports the size actually needed. Pass `NULL` if you do not need it |

## Values

**[ProcessInformationClass Values →](/gwapi/en/api/ntqueryinformationprocess/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Obtained from: OpenProcess / CreateProcessW (NtOpenProcess on the NT side). Access needed: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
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
| **NULL** | The value 0 meaning nothing / not provided. For a pointer, it points nowhere |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success — the answer is in the buffer |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer too small. Check ReturnLength and call again with a bigger one |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process |

## Malicious usage

**Attacker view** — This NT API for querying process information is used in anti-debug checks — checking whether a debugger is attached to its own process and stopping without acting if one is (Debugger Evasion, T1622). It is also used in discovery that collects information about other processes (Process Discovery, T1057).

**Defender view** — A process repeatedly performing debugger checks, or one that stops and does nothing when run in an analysis environment.

Defense — during analysis use tools/settings that bypass anti-debug, and observe the process's behavior over a longer period.
