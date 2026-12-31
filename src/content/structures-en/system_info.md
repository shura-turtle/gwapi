---
name: SYSTEM_INFO
header: sysinfoapi.h (Windows.h)
summary: >-
  Struct with machine info — CPU count, page size, processor architecture.
related: [GetSystemInfo, GetNativeSystemInfo, VirtualAlloc]
last_updated: "2026-12-31"
---

Filled by GetSystemInfo / GetNativeSystemInfo. Page size and allocation granularity matter for memory work.

## Definition

```c
typedef struct _SYSTEM_INFO {
  union {
    DWORD dwOemId;
    struct { WORD wProcessorArchitecture; WORD wReserved; };
  };
  DWORD     dwPageSize;
  LPVOID    lpMinimumApplicationAddress;
  LPVOID    lpMaximumApplicationAddress;
  DWORD_PTR dwActiveProcessorMask;
  DWORD     dwNumberOfProcessors;
  DWORD     dwProcessorType;
  DWORD     dwAllocationGranularity;
  WORD      wProcessorLevel;
  WORD      wProcessorRevision;
} SYSTEM_INFO;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `wProcessorArchitecture` | WORD | CPU architecture — PROCESSOR_ARCHITECTURE_AMD64 (9) / ARM64 (12), etc. |
| `dwPageSize` | DWORD | Memory page size (usually 4096) |
| `lpMinimumApplicationAddress` | LPVOID | Lowest user-mode address |
| `lpMaximumApplicationAddress` | LPVOID | Highest user-mode address |
| `dwActiveProcessorMask` | DWORD_PTR | Bitmask of active CPUs |
| `dwNumberOfProcessors` | DWORD | Number of logical CPUs |
| `dwProcessorType` | DWORD | Legacy processor type |
| `dwAllocationGranularity` | DWORD | Alignment for VirtualAlloc addresses (usually 65536) |
| `wProcessorLevel / wProcessorRevision` | WORD | CPU level/revision |

## Pitfalls

- Under WOW64, GetSystemInfo reports the 32-bit view — use GetNativeSystemInfo for the real architecture.
- dwNumberOfProcessors is logical CPUs — used for thread-pool sizing.
