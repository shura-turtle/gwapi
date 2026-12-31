---
name: NtQueryPerformanceCounter
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Reads the most precise clock (the performance counter) — the stopwatch used to measure how long code takes. The NT function underneath QueryPerformanceCounter."
why_use: "You get the frequency at the same time (Win32 needs a separate call). For when you want to go through the NT layer."
related: [NtQuerySystemTime, NtDelayExecution]
pitfalls:
  - "Documented alternative: QueryPerformanceCounter + QueryPerformanceFrequency — documented; normally just use those."
  - "A single counter value means nothing on its own — read it twice and divide the difference by the frequency to get seconds."
  - "The frequency does not change for the whole boot session — reading it once is enough."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryPerformanceCounter is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, performance counter, timer, stopwatch, timing]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryPerformanceCounter(
  PLARGE_INTEGER PerformanceCounter,
  PLARGE_INTEGER PerformanceFrequency
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| PerformanceCounter | <span class="sal sal-out">[out]</span> | PLARGE_INTEGER | Writes back the current counter value (OUT) |
| PerformanceFrequency | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | How much the counter increments per second; NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Calculation

| Name | Hex | Meaning |
|---|---|---|
| `elapsed_seconds` | `(end-start)/frequency` | Elapsed time (seconds) |
| `elapsed_ms` | `(end-start)*1000/frequency` | Elapsed time (milliseconds) |

## Terms

| Term | Explanation |
|---|---|
| `PLARGE_INTEGER` | The address of a 64-bit integer (LARGE_INTEGER) — for large numbers such as file sizes and times (100-ns units) |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Read — in practice this always succeeds |

## Example

```c
LARGE_INTEGER start, end, freq;
NtQueryPerformanceCounter(&start, &freq);
// ... the work to measure ...
NtQueryPerformanceCounter(&end, NULL);
double ms = (double)(end.QuadPart - start.QuadPart) * 1000.0
          / (double)freq.QuadPart;
```
