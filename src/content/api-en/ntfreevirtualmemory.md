---
name: NtFreeVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of VirtualFree/VirtualFreeEx. Frees memory that was taken.
why_use: >-
  When you want to bypass Win32. Normally just VirtualFreeEx.
related: [NtAllocateVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualFreeEx."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwFreeVirtualMemory is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, virtual memory, free]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtFreeVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   *BaseAddress,
  PSIZE_T RegionSize,
  ULONG   FreeType
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the target process — from NtOpenProcess / OpenProcess |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> | PVOID* | Address to free |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | Must be 0 for MEM_RELEASE |
| FreeType | <span class="sal sal-in">[in]</span> | ULONG | MEM_RELEASE (free everything) / MEM_DECOMMIT (free only the pages) |

## Values


### dwFreeType — MEM_* values

| Name | Hex | Meaning |
|---|---|---|
| `MEM_DECOMMIT` | `0x00004000` | Undo the commit — data is lost, the address space stays reserved |
| `MEM_RELEASE` | `0x00008000` | Give back the whole region — reserve + commit all gone. dwSize must be 0 |
| `MEM_COALESCE_PLACEHOLDERS` | `0x00000001` | Merge placeholders back together (with MEM_RELEASE) |
| `MEM_PRESERVE_PLACEHOLDER` | `0x00000002` | Keep the placeholder (with MEM_RELEASE) |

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
| `PSIZE_T` | Address of a SIZE_T variable — for writing back the answer size |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |
