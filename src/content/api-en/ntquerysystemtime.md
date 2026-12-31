---
name: NtQuerySystemTime
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Reads the system's current time (UTC). The NT function underneath GetSystemTimeAsFileTime — it returns 100-nanosecond units since 1601."
why_use: "When you want to go through the NT layer. The format is the same as FILETIME."
related: [NtSetSystemTime, NtQueryPerformanceCounter]
pitfalls:
  - "Documented alternative: GetSystemTimeAsFileTime / GetSystemTimePreciseAsFileTime — documented; normally just use those."
  - "UTC time — not local time. Convert the timezone to display it."
  - "This clock can be changed by the user/admin — do not use it to measure durations (use the performance counter)."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQuerySystemTime is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, system time, utc, filetime, time]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQuerySystemTime(
  PLARGE_INTEGER SystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SystemTime | <span class="sal sal-out">[out]</span> | PLARGE_INTEGER | Writes back the current UTC time (100-ns units since 1601-01-01) (OUT) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Value format

| Name | Hex | Meaning |
|---|---|---|
| `SystemTime.QuadPart` | `100-ns unit` | Counted since 1601 — the same as FILETIME |
| `Convert to Unix time` | `QuadPart/10000000 - 11644473600` | Seconds since 1970 |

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
LARGE_INTEGER now;
NtQuerySystemTime(&now);
ULONGLONG unixSec = now.QuadPart / 10000000ULL - 11644473600ULL;
```
