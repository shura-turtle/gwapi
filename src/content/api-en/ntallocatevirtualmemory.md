---
name: NtAllocateVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of VirtualAlloc/VirtualAllocEx. Reserves space in a process's memory.
why_use: >-
  When you want to bypass Win32. Normally just VirtualAllocEx.
related: [NtFreeVirtualMemory, NtProtectVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualAllocEx."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwAllocateVirtualMemory is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, virtual memory, allocate]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAllocateVirtualMemory(
  HANDLE    ProcessHandle,
  PVOID     *BaseAddress,
  ULONG_PTR ZeroBits,
  PSIZE_T   RegionSize,
  ULONG     AllocationType,
  ULONG     Protect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | PVOID* | IN: desired address (normally NULL), OUT: the address obtained |
| ZeroBits | <span class="sal sal-in">[in]</span> | ULONG_PTR | Normally 0 |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | IN: requested size, OUT: actual size obtained (rounded to pages) |
| AllocationType | <span class="sal sal-in">[in]</span> | ULONG | MEM_COMMIT \| MEM_RESERVE, etc. |
| Protect | <span class="sal sal-in">[in]</span> | ULONG | PAGE_READWRITE, etc. |

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/en/api/ntallocatevirtualmemory/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — handle of the process. Where you get it: OpenProcess. Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG_PTR` | An integer the same size as a pointer (64-bit on 64-bit Windows) |
| `PSIZE_T` | Address of a SIZE_T variable — for writing back the answer size |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |
| 0xC0000017 STATUS_NO_MEMORY | Not enough memory |

## Malicious usage

**Attacker view** — The NT version of VirtualAllocEx — a route for requesting executable memory in another process while evading hooks (T1106), one step of an injection chain (T1055.001). Requesting RWX in your own process is also used by shellcode loaders.

**Defender view** — ETW Threat Intelligence can record a remote allocation from the kernel, and VM_OPERATION access appears in Sysmon 10. If a private RWX region appears in the target followed by a thread / APC, the chain is clear.

Defense — watch ETW-TI allocation events together with Sysmon 10, and alert on cross-process RWX allocation.
