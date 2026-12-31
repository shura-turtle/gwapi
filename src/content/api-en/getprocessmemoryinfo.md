---
name: GetProcessMemoryInfo
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gets the numbers for how much memory a process is using
  in a PROCESS_MEMORY_COUNTERS_EX struct. Working set, private usage, and so on are included.
why_use: >-
  Used for finding memory leaks, writing Task Manager-like tools, and watching
  whether a program is eating a lot of memory.
related: [OpenProcess, GetProcessHandleCount, GetGuiResources]
pitfalls:
  - "You have to put sizeof(PROCESS_MEMORY_COUNTERS_EX) in the struct's cb field first. The cb parameter must be given that same size too."
  - "WorkingSetSize is the part actually present in RAM, PrivateUsage is the committed private memory — the two are not the same. When hunting a leak, watching PrivateUsage is more correct."
keywords: [memory, working set, private usage, psapi, memory usage]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessMemoryInfo(
  HANDLE                   Process,
  PPROCESS_MEMORY_COUNTERS ppsmemCounters,
  DWORD                    cb
);
```

You need `psapi.lib` when linking. If you want to use `PROCESS_MEMORY_COUNTERS_EX`,
you have to cast the struct when passing it (see the example below).

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Process | <span class="sal sal-in">[in]</span> | HANDLE | The process handle. Must include `PROCESS_QUERY_INFORMATION` (`0x0400`) or `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`), and `PROCESS_VM_READ` (`0x0010`) |
| ppsmemCounters | <span class="sal sal-out">[out]</span> | PPROCESS_MEMORY_COUNTERS | Address of the struct the answer is written into. `PROCESS_MEMORY_COUNTERS` or the more complete `PROCESS_MEMORY_COUNTERS_EX` |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Size of the struct — give exactly `sizeof(...)` |

## Values

**[Fields of the PROCESS_MEMORY_COUNTERS_EX struct, access rights needed on the Process handle Values →](/gwapi/en/api/getprocessmemoryinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one" |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| `SIZE_T` | A number showing a size. 64-bit in a 64-bit program, 32-bit in a 32-bit one |
| **Working set** | The part of a process's memory actually loaded in RAM |
| **Commit charge** | The amount of private memory Windows has recorded as "space guaranteed" for this process. It may be in RAM, or it may have gone into the pagefile |
| **Page fault** | The event where a needed memory page isn't in RAM, so Windows has to load it back in |
| **Pool** | The memory store the kernel (Windows' insides) uses. Paged = can be put down on disk, nonpaged = always stays in RAM |

## Return value

On success, `TRUE` with the answer in the struct. On failure, `FALSE` —
check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    PROCESS_MEMORY_COUNTERS_EX pmc;
    pmc.cb = sizeof(pmc);
    if (!GetProcessMemoryInfo(GetCurrentProcess(),
                              (PPROCESS_MEMORY_COUNTERS)&pmc, sizeof(pmc))) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("working set = %zu KB\n", pmc.WorkingSetSize / 1024);
    printf("private     = %zu KB\n", pmc.PrivateUsage / 1024);
    printf("page faults = %lu\n", pmc.PageFaultCount);
    return 0;
}
```
