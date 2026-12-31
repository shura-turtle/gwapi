---
name: NtReadVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of ReadProcessMemory. It reads another process's memory.
why_use: >-
  When you want to bypass Win32. Normally just use ReadProcessMemory.
related: [NtWriteVirtualMemory]
pitfalls:
  - "Documented alternative: ReadProcessMemory."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwReadVirtualMemory is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, read memory]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReadVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   BaseAddress,
  PVOID   Buffer,
  SIZE_T  BufferSize,
  PSIZE_T NumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — obtained from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | The address inside the target to read from |
| Buffer | <span class="sal sal-out">[out]</span> | PVOID | Buffer on your side to receive the data |
| BufferSize | <span class="sal sal-in">[in]</span> | SIZE_T | Number of bytes to read |
| NumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSIZE_T | The number actually read; NULL if you do not need it |

## Values

**[Return value Values →](/gwapi/en/api/ntreadvirtualmemory/values/)**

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
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `PSIZE_T` | The address of a SIZE_T variable — where the resulting size is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Buffer** | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC0000005 STATUS_ACCESS_VIOLATION | Wrong address / no read permission |
| 0x8000000D STATUS_PARTIAL_COPY | Only part of it could be read |

## Malicious usage

**Attacker view** — The NT version of ReadProcessMemory — reading LSASS memory to extract credentials (T1003.001), called directly to evade hooks (T1106). Stealers that read browsers / tokens use it too.

**Defender view** — Opening LSASS with VM_READ access in Sysmon 10 is the main signal, and ETW Threat Intelligence can record the read itself. A source process that has no normal reason to read LSASS is suspicious.

Defense — alert on opening LSASS with VM_READ (Sysmon 10) and enable Credential Guard / LSASS PPL.
