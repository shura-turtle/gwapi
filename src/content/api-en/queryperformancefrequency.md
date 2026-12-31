---
name: QueryPerformanceFrequency
dll: kernel32.dll
header: profileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Tells you how much the performance counter rises in one second (ticks per second).
  Only dividing the QueryPerformanceCounter number by this
  makes it seconds.
why_use: >-
  Used because you need it to convert a counter difference into real time.
  The value does not change for a whole boot, so calling it once when the program starts is enough.
related: [QueryPerformanceCounter, GetTickCount64]
pitfalls:
  - "The frequency differs from machine to machine. Do not hard-code a constant; call the API to get it."
keywords: [performance frequency, qpf, ticks per second, measure time]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryPerformanceFrequency(
  LARGE_INTEGER *lpFrequency
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFrequency | <span class="sal sal-out">[out]</span> | LARGE_INTEGER* | Address of the variable that receives the tick count per second. The actual value is in `.QuadPart` |






## Terms

| Term | Explanation |
|---|---|
| `LARGE_INTEGER` | A 64-bit integer. For large numbers such as file sizes and times |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | An address of a place in memory. It is not the data itself, but where the data is. Like a sheet of paper with a house address — the paper is not the house |

## Return value

`TRUE` on success. In practice on Windows it almost never fails.

## Example

```c
LARGE_INTEGER freq;
QueryPerformanceFrequency(&freq);
printf("counter ticks per second: %lld\n", freq.QuadPart);
```
