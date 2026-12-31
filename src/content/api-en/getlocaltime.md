---
name: GetLocalTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the current time in your local time, split into year/month/day/hour.
why_use: >-
  The easiest way to show the user the time/date. Windows has already done the timezone conversion for you.
related: [GetSystemTimeAsFileTime, SetLocalTime, GetTimeZoneInformation]
pitfalls:
  - "Don't use it for storing/comparing — if the timezone changes, or clocks shift for DST in countries that have it, the value jumps. For storing, use UTC FILETIME."
  - "Don't use it to measure durations — if the user changes the clock, the duration will be wrong. Use GetTickCount64 / QueryPerformanceCounter."
keywords: [local time, clock, date, time]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetLocalTime(
  LPSYSTEMTIME lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-out">[out]</span> | LPSYSTEMTIME | Place where the resulting SYSTEMTIME is written |

## Values

**[SYSTEMTIME fields, FILETIME Values →](/gwapi/en/api/getlocaltime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SYSTEMTIME` | A struct split into year, month, day, hour, minute, second, and millisecond. Easy for humans to read. `wDayOfWeek` 0=Sunday … 6=Saturday |
| **Local time** | The timezone time set on your machine. For Myanmar, UTC+06:30 |
| `VOID` | Returns nothing, never fails |

## Return value

Returns nothing (void). Never fails.

## Example

```c
SYSTEMTIME st;
GetLocalTime(&st);
printf("%04u-%02u-%02u %02u:%02u:%02u\n", st.wYear, st.wMonth,
       st.wDay, st.wHour, st.wMinute, st.wSecond);
```
