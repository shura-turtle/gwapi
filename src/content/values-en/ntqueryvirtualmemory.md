---
title: "NtQueryVirtualMemory values"
api: "NtQueryVirtualMemory"
slug_ref: "ntqueryvirtualmemory"
---

All the values used on this page are collected here — no need to look anywhere else.

## MemoryInformationClass — all classes

| Name | Hex | Meaning |
|---|---|---|
| `MemoryBasicInformation` | `0x0 (0)` | Basic memory information (same as VirtualQuery) |
| `MemoryWorkingSetInformation` | `0x1 (1)` | Working set |
| `MemoryMappedFilenameInformation` | `0x2 (2)` | Name of the mapped file |
| `MemoryRegionInformation` | `0x3 (3)` | Region |
| `MemoryWorkingSetExInformation` | `0x4 (4)` | Working set Ex |
| `MemorySharedCommitInformation` | `0x5 (5)` | Shared commit |
| `MemoryImageInformation` | `0x6 (6)` | Image |
| `MemoryRegionInformationEx` | `0x7 (7)` | Region Ex |
| `MemoryPrivilegedBasicInformation` | `0x8 (8)` | Privileged basic |
| `MemoryEnclaveImageInformation` | `0x9 (9)` | Enclave image |
| `MemoryBasicInformationCapped` | `0xA (10)` | Basic (capped) |
| `MemoryPhysicalContiguityInformation` | `0xB (11)` | Physical contiguity |
| `MemoryGraphicsInformation` | `0xC (12)` | Graphics |
| `MemoryNumaInformation` | `0xD (13)` | NUMA |
| `MemoryPartitionInformation` | `0xE (14)` | Partition |
| `MemoryImageExtensionInformation` | `0xF (15)` | Image extension |
