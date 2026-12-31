---
name: SystemTimeToFileTime
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Converts a year/month/day/hour SYSTEMTIME into a FILETIME number. The reverse of FileTimeToSystemTime.
why_use: >-
  To compare a date with a file time, or to set a file time with SetFileTime, you must convert with this first.
related: [FileTimeToSystemTime, GetSystemTimeAsFileTime, CompareFileTime]
pitfalls:
  - "The input is treated as UTC. If you pass local time, the result will be off by hours."
  - "wDayOfWeek does not need to be filled in — Windows computes it itself. Even if filled in wrongly, it is ignored."
  - "Giving a nonexistent date (e.g. Feb 30) fails with FALSE."
keywords: [convert, conversion, SYSTEMTIME, FILETIME]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SystemTimeToFileTime(
  const SYSTEMTIME *lpSystemTime,
  LPFILETIME        lpFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-in">[in]</span> | const SYSTEMTIME* | The SYSTEMTIME to convert (treated as UTC) |
| lpFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Place where the resulting FILETIME is written |

## Values

**[SYSTEMTIME fields, FILETIME Values →](/gwapi/en/api/systemtimetofiletime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `FILETIME` | A 64-bit count of 100-nanosecond intervals (0.0000001 seconds) from 1601-01-01 00:00 UTC. Split into `dwLowDateTime` + `dwHighDateTime`. Not for humans to read; good for comparing/storing |
| `SYSTEMTIME` | A struct split into year, month, day, hour, minute, second, millisecond. Easy for humans to read. `wDayOfWeek` 0=Sunday … 6=Saturday |
| **UTC** | The global standard time. Myanmar time is UTC+06:30. Storing file times in UTC keeps them correct even if the country changes |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()` (usually 87).

## Example

```c
SYSTEMTIME st = {2026, 12, 0, 30, 12, 0, 0, 0}; /* 2026-12-30 12:00 UTC */
FILETIME ft;
if (SystemTimeToFileTime(&st, &ft))
    printf("low=%lu high=%lu\n", ft.dwLowDateTime, ft.dwHighDateTime);
```
