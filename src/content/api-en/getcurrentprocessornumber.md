---
name: GetCurrentProcessorNumber
dll: kernel32.dll
header: processthreadsapi.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Gets the number of the CPU core (logical processor) that the thread
  running this code is currently running on. It starts from 0.
why_use: >-
  Used to check whether threads are moving from one CPU to another, or in programs
  with per-CPU data, to know "which CPU am I on right now".
related: [GetCurrentProcessorNumberEx, GetSystemInfo, SetThreadAffinityMask]
pitfalls:
  - "On a machine with more than 64 logical processors, this API only returns the number within the processor group — without the group number. If you need the group too, use GetCurrentProcessorNumberEx."
  - "The answer is only correct for the moment of the call. On the next run, the thread may be on a different CPU."
keywords: [cpu, processor, core, thread, cpu number, processor group]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentProcessorNumber(void);
```

No parameters.

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | — | Nothing to pass |

## Values

| Returned value | Meaning |
|---|---|
| `0` | Running on the first logical processor |
| `1`, `2`, ... | Running on the logical processor with that number. On an 8-core (16-thread) machine, within 0–15 |
| Number within the group | With more than 64 logical processors, Windows splits the CPUs into groups (up to 64 per group). This API only returns the number within the group (0–63), without saying which group |

If you need the group number too, use `GetCurrentProcessorNumberEx` —
it fills both the group and the number into a `PROCESSOR_NUMBER` struct.

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295) |
| **Thread** | A path of work inside a program. One program can have many threads |
| **Logical processor** | A CPU as Windows sees it. With Hyper-Threading, one physical core becomes 2 logical ones |
| **Processor group** | On machines with more than 64 logical processors, Windows groups them 64 at a time. Numbering restarts from 0 in each group |

## Return value

The number (starting from 0) of the logical processor the current thread is running on.
It never fails — no need to check `GetLastError`.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD cpu = GetCurrentProcessorNumber();
    printf("running on CPU %lu now\n", cpu);
    return 0;
}
```
