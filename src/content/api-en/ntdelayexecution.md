---
name: NtDelayExecution
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Puts a thread to sleep until a specified time. The NT function underneath Sleep/SleepEx — the difference is the time is given in 100-nanosecond units, not milliseconds."
why_use: "When you need a sleep more precise than milliseconds, or want to specify an absolute time (when to wake)."
related: [NtYieldExecution, NtWaitForSingleObject, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: Sleep (milliseconds) / SleepEx (alertable) — documented; normally just use those."
  - "A negative number = how long from now (relative); a positive number = when to wake (absolute, 100-ns units since 1601). Get the sign wrong and it returns immediately / sleeps for a very long time."
  - "1 millisecond = 10000 (100-ns units). 1 second = 10000000."
  - "With Alertable=TRUE, an arriving APC can wake it early with STATUS_USER_APC / STATUS_ALERTED — you must recompute the remaining time yourself."
  - "Not exactly the requested time — it can be late depending on timer resolution."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwDelayExecution is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, delay, sleep, wait]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtDelayExecution(
  BOOLEAN        Alertable,
  PLARGE_INTEGER DelayInterval
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Alertable | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, an arriving APC/alert wakes it interruptingly; if FALSE, it wakes only when the time is up |
| DelayInterval | <span class="sal sal-in">[in]</span> | PLARGE_INTEGER | Sleep duration (100-ns units) — negative = relative, positive = absolute |

## Values

All the values used on this page are gathered here — no need to look elsewhere.

### DelayInterval — example values

| Name | Hex | Meaning |
|---|---|---|
| `-10000` | `-10000` | Sleep for 1 millisecond |
| `-10000000` | `-10000000` | Sleep for 1 second |
| `0` | `0` | Return immediately (yield-like) |
| `positive number` | `—` | Wake when the absolute time counted from 1601-01-01 arrives |

## Terms

| Term | Explanation |
|---|---|
| `BOOLEAN` | 1-byte yes/no. Different from Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — large numbers such as file size and time (100-ns units) |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `APC` | Asynchronous Procedure Call — a callback invoked interruptingly when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Woke because the time was up |
| 0x000000C0 STATUS_USER_APC | Woke early because of an APC (Alertable=TRUE) |
| 0x00000101 STATUS_ALERTED | Woke early because of an alert |

## Example

```c
LARGE_INTEGER delay;
delay.QuadPart = -5000000; // 500 ms (negative = relative)
NTSTATUS st = NtDelayExecution(FALSE, &delay);
```
