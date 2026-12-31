---
name: GetSystemTimeAsFileTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the current time (UTC) in FILETIME form. It doesn't break it into year/month/day; it gives it as a single number.
why_use: >-
  The best form for storing time, comparing it, and checking it against file times. To show it to a person, convert it with FileTimeToSystemTime first, then show it.
related: [FileTimeToSystemTime, GetLocalTime, CompareFileTime, GetTickCount64]
pitfalls:
  - "This is UTC time, not Myanmar time. It's six and a half hours off, so showing it directly will be wrong."
  - "The precision is shown in 100ns units, but the real clock usually only updates about every ~15ms. Use QueryPerformanceCounter to measure durations."
  - "If the user changes the system clock, this value changes along with it — it can even go backwards."
keywords: [UTC, time, FILETIME, now]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetSystemTimeAsFileTime(
  LPFILETIME lpSystemTimeAsFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTimeAsFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Address of the struct the answer FILETIME is written into |

## Values

**[SYSTEMTIME fields, FILETIME Values →](/gwapi/en/api/getsystemtimeasfiletime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `FILETIME` | A 64-bit count of 100-nanosecond (0.0000001 second) units counted from 1601-01-01 00:00 UTC. Split into two parts, `dwLowDateTime` + `dwHighDateTime`. Not for people to read; good for comparing/storing |
| **UTC** | The worldwide standard time. Myanmar time is UTC+06:30. When storing file times, store them in UTC so they aren't wrong when the country changes |
| `VOID` | Returns nothing. This API doesn't fail |

## Return value

Returns nothing (void). An API that doesn't fail — if the parameter is right, you always get an answer.

## Example

```c
FILETIME ft;
GetSystemTimeAsFileTime(&ft);
SYSTEMTIME st;
FileTimeToSystemTime(&ft, &st);
printf("%04u-%02u-%02u %02u:%02u UTC\n",
       st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute);
```
