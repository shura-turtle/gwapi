---
name: GetSystemInfo
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the machine's basic information — CPU type, number of cores,
  page size, and so on, filled into a SYSTEM_INFO struct.
why_use: >-
  Used to know the page size when handling memory page by page, and to know the core count
  when deciding how many threads to open.
related: [GetNativeSystemInfo, GlobalMemoryStatusEx, IsWow64Process]
pitfalls:
  - "If a 32-bit program runs on 64-bit Windows (WOW64), this API lies and says it's a 32-bit CPU. Use GetNativeSystemInfo if you want to know the real machine."
  - "dwNumberOfProcessors is the number of logical processors (including hyper-threading), not the number of physical cores."
keywords: [system info, cpu, page size, core, machine information]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetSystemInfo(
  LPSYSTEM_INFO lpSystemInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemInfo | <span class="sal sal-out">[out]</span> | LPSYSTEM_INFO | Address of the `SYSTEM_INFO` struct that receives the information |

Important fields — `wProcessorArchitecture` (CPU type, for example `PROCESSOR_ARCHITECTURE_AMD64` = 9), `dwPageSize` (normally 4096), `dwAllocationGranularity` (normally 65536), `dwNumberOfProcessors` (number of logical cores), `lpMinimumApplicationAddress` / `lpMaximumApplicationAddress` (the usable address range).

## Values

**[wProcessorArchitecture Values →](/gwapi/en/api/getsysteminfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Pointer** | The address of a place in memory. Not the data itself, the place where the data is. Like a sheet of paper with a house address — the paper is not the house |
| **Struct** | A shape that groups related pieces of information together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value

Returns nothing (`VOID`). There is no failure.

## Example

```c
SYSTEM_INFO si;
GetSystemInfo(&si);
printf("arch=%u cores=%lu page=%lu\n",
       si.wProcessorArchitecture,
       si.dwNumberOfProcessors, si.dwPageSize);
```
