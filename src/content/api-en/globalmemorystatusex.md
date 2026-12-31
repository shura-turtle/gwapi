---
name: GlobalMemoryStatusEx
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Fills a MEMORYSTATUSEX struct with how much RAM the machine has
  and how much is free.
why_use: >-
  Use it so a program that will use a lot of memory can check beforehand whether there is enough RAM,
  and in system-monitor-style programs to show RAM usage.
related: [GetSystemInfo]
pitfalls:
  - "Before calling, set dwLength to sizeof(MEMORYSTATUSEX) first. Forgetting this makes the API fail."
  - "In a 32-bit program, ullTotalVirtual only shows your own address space (~2GB), not all the machine's RAM. The real RAM is ullTotalPhys."
  - "This is only a snapshot at the moment of the call. It can change immediately, so do not make exact decisions from it."
keywords: [memory, ram, memory status, check ram]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GlobalMemoryStatusEx(
  LPMEMORYSTATUSEX lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-inout">[in, out]</span> | LPMEMORYSTATUSEX | Address of the struct that receives the information. Before calling, you must set `dwLength = sizeof(MEMORYSTATUSEX)` |

The important fields are `dwMemoryLoad` (RAM usage percentage, 0–100), `ullTotalPhys` (total RAM in bytes), `ullAvailPhys` (free RAM), `ullTotalPageFile` / `ullAvailPageFile`, and `ullTotalVirtual` / `ullAvailVirtual` (your process's address space).

## Values

All the values used on this page are collected here — no need to look elsewhere.

### dwMemoryLoad

| Name | Hex | Meaning |
|---|---|---|
| `0 – 100` | `0x0 – 0x64` | Memory usage percentage |

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |
| **Struct** | A layout grouping related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()`. The most common failure is `ERROR_INVALID_PARAMETER` (87) from not setting `dwLength`.

## Example

```c
MEMORYSTATUSEX ms;
ms.dwLength = sizeof(ms);
if (GlobalMemoryStatusEx(&ms))
    printf("RAM %llu MB, free %llu MB, load %lu%%\n",
           ms.ullTotalPhys / (1024 * 1024),
           ms.ullAvailPhys / (1024 * 1024),
           ms.dwMemoryLoad);
```
