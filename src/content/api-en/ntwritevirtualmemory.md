---
name: NtWriteVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of WriteProcessMemory. It writes into another process's memory.
why_use: >-
  When you want to bypass Win32. Normally just use WriteProcessMemory.
related: [NtReadVirtualMemory, NtAllocateVirtualMemory]
pitfalls:
  - "Documented alternative: WriteProcessMemory."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before using it. ZwWriteVirtualMemory is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, write memory]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtWriteVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   BaseAddress,
  PVOID   Buffer,
  SIZE_T  BufferSize,
  PSIZE_T NumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — obtained from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | The address inside the target to write to |
| Buffer | <span class="sal sal-in">[in]</span> | PVOID | The data to write |
| BufferSize | <span class="sal sal-in">[in]</span> | SIZE_T | Number of bytes |
| NumberOfBytesWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSIZE_T | The number actually written; NULL if you do not need it |

## Values

**[Return value Values →](/gwapi/en/api/ntwritevirtualmemory/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Where it comes from: OpenProcess. Required rights: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `PSIZE_T` | The address of a SIZE_T variable — so the result size can be written there |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS), a negative value = error. It is not the same as a Win32 error code |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Not enough access. It may be a protected process / a privilege may be required |
| 0xC0000005 STATUS_ACCESS_VIOLATION | Wrong address / no write permission |
| 0x8000000D STATUS_PARTIAL_COPY | Only part of it was written |

## Malicious usage

**Attacker view** — The NT version of WriteProcessMemory — called directly to write injected code into target memory while avoiding hooks (T1106) (T1055.001 / T1055.012). It is common in loaders that use direct syscalls.

**Defender view** — It is still visible in kernel telemetry — the ETW Threat Intelligence cross-process write event, and VM_WRITE access in Sysmon 10. After the write, a protection flip or a remote thread (Sysmon 8) often follows.

Defense — monitor cross-process writes with ETW-TI / an EDR and alert on them together with the Sysmon 8+10 chain.
