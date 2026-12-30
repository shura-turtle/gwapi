---
title: "GetProcessMemoryInfo values"
api: "GetProcessMemoryInfo"
slug_ref: "getprocessmemoryinfo"
---

## Fields of the PROCESS_MEMORY_COUNTERS_EX struct

```c
typedef struct _PROCESS_MEMORY_COUNTERS_EX {
  DWORD  cb;
  DWORD  PageFaultCount;
  SIZE_T PeakWorkingSetSize;
  SIZE_T WorkingSetSize;
  SIZE_T QuotaPeakPagedPoolUsage;
  SIZE_T QuotaPagedPoolUsage;
  SIZE_T QuotaPeakNonPagedPoolUsage;
  SIZE_T QuotaNonPagedPoolUsage;
  SIZE_T PagefileUsage;
  SIZE_T PeakPagefileUsage;
  SIZE_T PrivateUsage;
} PROCESS_MEMORY_COUNTERS_EX;
```

| Field | Meaning |
|---|---|
| cb | Size of the struct (bytes). You must fill this in yourself before calling |
| PageFaultCount | Number of page faults that have occurred. Times a memory page had to be loaded back into RAM |
| PeakWorkingSetSize | Largest working set size so far (bytes) |
| WorkingSetSize | Size of this process's memory actually in RAM right now (bytes). Shared DLL pages are included. Windows may trim this under RAM pressure |
| QuotaPeakPagedPoolUsage | Largest amount of paged pool (a kind of kernel memory) used so far (bytes) |
| QuotaPagedPoolUsage | Amount of paged pool in use now (bytes) |
| QuotaPeakNonPagedPoolUsage | Largest amount of nonpaged pool (kernel memory never paged out of RAM) used so far (bytes) |
| QuotaNonPagedPoolUsage | Amount of nonpaged pool in use now (bytes) |
| PagefileUsage | Commit charge (bytes) — the amount of private memory Windows has guaranteed for this process. Despite Pagefile in the name, it is not only what is in the pagefile |
| PeakPagefileUsage | Largest commit charge so far (bytes) |
| PrivateUsage | Same as PagefileUsage — commit charge (bytes). A field only present in `PROCESS_MEMORY_COUNTERS_EX`. Watch this when hunting leaks |

## Access rights required on the process handle

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Right to query process information (or the limited one below) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Right to query only some information — this also works for this API |
| `PROCESS_VM_READ` | `0x0010` | Right to read its memory. This is also needed |
