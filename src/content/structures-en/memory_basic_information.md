---
name: MEMORY_BASIC_INFORMATION
header: winnt.h (Windows.h)
summary: >-
  Struct describing a memory region — base, size, state, protection.
related: [VirtualQuery, VirtualQueryEx, VirtualAlloc, VirtualProtect]
last_updated: "2026-12-31"
---

Filled by VirtualQuery / VirtualQueryEx. Key for scanning process memory and finding RWX regions.

## Definition

```c
typedef struct _MEMORY_BASIC_INFORMATION {
  PVOID  BaseAddress;
  PVOID  AllocationBase;
  DWORD  AllocationProtect;
  WORD   PartitionId;
  SIZE_T RegionSize;
  DWORD  State;       // MEM_COMMIT / MEM_RESERVE / MEM_FREE
  DWORD  Protect;     // PAGE_READWRITE, PAGE_EXECUTE_READWRITE, ...
  DWORD  Type;        // MEM_IMAGE / MEM_MAPPED / MEM_PRIVATE
} MEMORY_BASIC_INFORMATION;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `BaseAddress` | PVOID | Start address of the region (page-aligned) |
| `AllocationBase` | PVOID | Base address of the original VirtualAlloc allocation |
| `AllocationProtect` | DWORD | Protection at allocation time |
| `PartitionId` | WORD | Memory partition ID (usually 0) |
| `RegionSize` | SIZE_T | Size of this region in bytes — next region is BaseAddress+RegionSize |
| `State` | DWORD | MEM_COMMIT (usable) / MEM_RESERVE / MEM_FREE |
| `Protect` | DWORD | Current protection — PAGE_* values |
| `Type` | DWORD | MEM_IMAGE (DLL/exe) / MEM_MAPPED (file map) / MEM_PRIVATE (heap/stack) |

## Pitfalls

- MEM_PRIVATE + PAGE_EXECUTE_READWRITE is a shellcode/injection sign — defenders hunt it.
- RegionSize is a multiple of the page size — not necessarily what you asked for.
