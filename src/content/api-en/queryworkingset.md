---
name: QueryWorkingSet
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the working set of a process — the pages actually resident in
  physical RAM right now. For each page you get its address plus
  protection/share details. From Windows 7 onward it also exists in
  kernel32.dll as K32QueryWorkingSet.
why_use: >-
  Used by tools that measure in detail how much RAM a process really uses,
  and how much is private versus shared. If a rough figure is enough,
  GetProcessMemoryInfo is simpler.
related: [GetProcessMemoryInfo, EmptyWorkingSet, EnumProcesses, OpenProcess]
pitfalls:
  - "The buffer size cannot be known in advance — too small and it fails with FALSE + ERROR_BAD_LENGTH (24), writing the needed count into NumberOfEntries. Grow the buffer from that and call again in a loop."
  - "cb is a byte count. The size needed is roughly sizeof(PSAPI_WORKING_SET_INFORMATION) + NumberOfEntries * sizeof(PSAPI_WORKING_SET_BLOCK)."
  - "The process handle needs PROCESS_QUERY_INFORMATION and PROCESS_VM_READ access."
  - "The working set changes all the time — the list you get is a snapshot of the moment you called."
keywords: [working set, K32QueryWorkingSet, RAM pages, resident pages]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL QueryWorkingSet(
  HANDLE hProcess,
  PVOID  pv,
  DWORD  cb
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to inspect. Source: `OpenProcess` |
| pv | <span class="sal sal-out">[out]</span> | PVOID | Buffer to receive the answer as `PSAPI_WORKING_SET_INFORMATION` |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (bytes) |

## Values

**[WorkingSetInfo block bits (Protection, ShareCount, Shared, VirtualPage) and ERROR_BAD_LENGTH Values →](/gwapi/en/api/queryworkingset/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hProcess`** — handle of a process. Source: `OpenProcess`. Access needed: `PROCESS_QUERY_INFORMATION | PROCESS_VM_READ`.
- Close it with `CloseHandle` when done.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| `PVOID` | A pointer that can point at data of any type |
| **Working set** | The part of a process's pages actually resident in physical RAM right now |
| **Page** | One 4 KB piece of memory. Windows moves pages in and out of RAM a page at a time |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, with `NumberOfEntries` and the page blocks in the buffer. On failure `FALSE` + `GetLastError()` — a too-small buffer gives `ERROR_BAD_LENGTH` (24) and `NumberOfEntries` holds the count needed.

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "psapi.lib")

DWORD cb = sizeof(PSAPI_WORKING_SET_INFORMATION)
         + 8192 * sizeof(PSAPI_WORKING_SET_BLOCK);
PSAPI_WORKING_SET_INFORMATION *wsi = NULL;
for (;;) {
    wsi = (PSAPI_WORKING_SET_INFORMATION*)malloc(cb);
    if (QueryWorkingSet(hProcess, wsi, cb)) break;
    if (GetLastError() != ERROR_BAD_LENGTH) return 1;
    cb = sizeof(PSAPI_WORKING_SET_INFORMATION)
       + (DWORD)(wsi->NumberOfEntries * 2)
         * sizeof(PSAPI_WORKING_SET_BLOCK);
    free(wsi);
}
printf("resident pages: %llu\n",
       (unsigned long long)wsi->NumberOfEntries);
free(wsi);
```

## Malicious usage

**Attacker view** — Not an attacking API by itself, but it shows up in tools that inspect process memory in detail (and in malware checking its own state) — for example looking for injected pages or checking memory before a dump.

**Defender view** — No dedicated event log. Look at it together with opening another process with `PROCESS_VM_READ` (Sysmon Event ID 10).

Defense — Watch programs that open other processes with VM_READ in your EDR.
