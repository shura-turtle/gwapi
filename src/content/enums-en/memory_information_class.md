---
name: MEMORY_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryVirtualMemory asks for.
related: [NtQueryVirtualMemory, VirtualQuery, VirtualQueryEx]
last_updated: "2026-12-31"
---

The NT layer under VirtualAlloc/VirtualQuery — ask about memory regions, mapped file names, and more.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `MemoryBasicInformation` | Region state (MEMORY_BASIC_INFORMATION) |
| `1` | `MemoryWorkingSetInformation` | Working set page list |
| `2` | `MemoryMappedFilenameInformation` | Mapped file name |
| `3` | `MemoryRegionInformation` | Region information |
| `4` | `MemoryWorkingSetExInformation` | Working set Ex with share counts |
| `5` | `MemorySharedCommitInformation` | Shared commit information |
| `6` | `MemoryImageInformation` | Image information |
| `7` | `MemoryRegionInformationEx` | Region information Ex |
| `8` | `MemoryPrivilegedBasicInformation` | Privileged basic information |
| `9` | `MemoryEnclaveImageInformation` | Enclave image information |
| `10` | `MemoryBasicInformationCapped` | Basic information capped |
| `11` | `MemoryPhysicalContiguityInformation` | Physical contiguity information |
| `12` | `MaxMemoryInfoClass` | End marker |

## Pitfalls

- MemoryMappedFilenameInformation tells which file an address was mapped from — useful when checking for injection (defensive).
