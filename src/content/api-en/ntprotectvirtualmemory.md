---
name: NtProtectVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of VirtualProtect/VirtualProtectEx. It changes memory page protection.
why_use: >-
  When you want to bypass Win32. Normally just use VirtualProtectEx.
related: [NtAllocateVirtualMemory, NtQueryVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualProtectEx."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwProtectVirtualMemory is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, protect, page]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtProtectVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   *BaseAddress,
  PSIZE_T RegionSize,
  ULONG   NewProtect,
  PULONG  OldProtect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — obtained from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> | PVOID* | The address to change (rounded to the start of the page) |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | Size |
| NewProtect | <span class="sal sal-in">[in]</span> | ULONG | PAGE_EXECUTE_READ etc. |
| OldProtect | <span class="sal sal-out">[out]</span> | PULONG | Reports the previous protection |

## Values

**[flNewProtect (PAGE_*) Values →](/gwapi/en/api/ntprotectvirtualmemory/values/)**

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
| `PSIZE_T` | The address of a SIZE_T variable — where the resulting size is written |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `PULONG` | The address of a ULONG variable — where the result is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. It may be a protected process or need a privilege |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |

## Malicious usage

**Attacker view** — The NT version of VirtualProtectEx — making a written payload executable inside the target, called directly to evade hooks (T1106) (T1055.001). The RW→RX flip is a standard loader step.

**Defender view** — ETW Threat Intelligence can see remote protection changes from the kernel, and Sysmon 10 shows VM_OPERATION access. Combined with private memory becoming executable and code then running from it, this confirms the activity.

Defense — monitor ETW-TI protection-change events and alert on cross-process RW→RX flips.
