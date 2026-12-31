---
name: QueryPerformanceCounter
dll: kernel32.dll
header: profileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  The most precise timing tool. The counter value is a number that rises with time;
  read that number twice and take the difference, and you can measure
  a duration down to microsecond level.
why_use: >-
  Used to measure performance (benchmarking) and frame duration in games.
  It is much more precise than GetTickCount64.
related: [QueryPerformanceFrequency, GetTickCount64]
pitfalls:
  - "The counter value alone means nothing. Only dividing by QueryPerformanceFrequency makes it seconds."
  - "It is not clock time. Do not use this if you want the date/time; it is only for measuring durations."
keywords: [performance counter, qpc, measure time, benchmark]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryPerformanceCounter(
  LARGE_INTEGER *lpPerformanceCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPerformanceCount | <span class="sal sal-out">[out]</span> | LARGE_INTEGER* | Address of the variable that receives the counter value. The actual value is in `.QuadPart` |






## Terms

| Term | Explanation |
|---|---|
| `LARGE_INTEGER` | A 64-bit integer. For large numbers such as file sizes and times |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | An address of a place in memory. It is not the data itself, but where the data is. Like a sheet of paper with a house address — the paper is not the house |

## Return value

`TRUE` on success. In practice on Windows it almost never fails, but checking the return is good.

## Example

```c
LARGE_INTEGER start, end, freq;
QueryPerformanceFrequency(&freq);
QueryPerformanceCounter(&start);
/* ... code to measure ... */
QueryPerformanceCounter(&end);
double sec = (double)(end.QuadPart - start.QuadPart) / freq.QuadPart;
printf("took %.6f sec\n", sec);
```
