---
name: NtQueryVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of VirtualQuery/VirtualQueryEx. It queries memory region information (state, protection, type).
why_use: >-
  Used to inspect the memory map and find injected regions. Normally just use VirtualQueryEx.
related: [NtProtectVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualQueryEx."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryVirtualMemory is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, virtual query, memory map]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryVirtualMemory(
  HANDLE                   ProcessHandle,
  PVOID                    BaseAddress,
  MEMORY_INFORMATION_CLASS MemoryInformationClass,
  PVOID                    MemoryInformation,
  SIZE_T                   MemoryInformationLength,
  PSIZE_T                  ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — obtained from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | The address to query |
| MemoryInformationClass | <span class="sal sal-in">[in]</span> | MEMORY_INFORMATION_CLASS | 0 = MemoryBasicInformation |
| MemoryInformation | <span class="sal sal-out">[out]</span> | PVOID | Result buffer (MEMORY_BASIC_INFORMATION) |
| MemoryInformationLength | <span class="sal sal-in">[in]</span> | SIZE_T | Buffer size |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSIZE_T | The size actually needed; NULL if you do not need it |

## Values

**[MemoryInformationClass Values →](/gwapi/en/api/ntqueryvirtualmemory/values/)**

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
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer size does not match. Check ReturnLength and call again |
