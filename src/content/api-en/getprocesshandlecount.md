---
name: GetProcessHandleCount
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Counts how many handles a process currently has open in total.
why_use: >-
  Mainly used to find handle leaks — if the handle count keeps rising while the program runs
  and doesn't come down, there's a place where CloseHandle was forgotten.
related: [OpenProcess, CloseHandle, GetProcessMemoryInfo, GetGuiResources]
pitfalls:
  - "The count is only for the moment you call it. To check for a leak, measure twice some time apart and compare."
keywords: [handle count, handle leak, process, number of handles]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessHandleCount(
  HANDLE hProcess,
  PDWORD pdwHandleCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | The process handle. Must include `PROCESS_QUERY_INFORMATION` (`0x0400`) or `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access |
| pdwHandleCount | <span class="sal sal-out">[out]</span> | PDWORD | Address of the DWORD variable the answer count is written into (`&count`) |

## Values

### Access rights needed on hProcess

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | The right to ask for full process information |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | The right to ask for only some information. This alone is enough for this API |

The count includes all types — file handles, registry key handles, thread handles,
event/mutex handles, and so on. It doesn't break them down by type —
just one total.

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". Hand it back with CloseHandle when done |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| `PDWORD` | The address of a DWORD variable. The API writes the answer into it |
| **Handle leak** | Opening a handle and not closing it again. Over time thousands of handles pile up and the program can end up unable to open new files |

## Return value

On success, `TRUE` with the count in `*pdwHandleCount`.
On failure, `FALSE` — check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD count = 0;
    if (!GetProcessHandleCount(GetCurrentProcess(), &count)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("total handles = %lu\n", count);
    return 0;
}
```
