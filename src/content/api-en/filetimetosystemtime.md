---
name: FileTimeToSystemTime
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Converts a FILETIME value (in 100ns units) into a human-readable SYSTEMTIME with year/month/day/hour fields.
why_use: >-
  When you want to show a file's modification time, or a time obtained from GetSystemTimeAsFileTime, on screen, you convert it with this first.
related: [SystemTimeToFileTime, GetSystemTimeAsFileTime, GetLocalTime, CompareFileTime]
pitfalls:
  - "The converted time is still UTC — not local time yet. To show Myanmar time, call FileTimeToLocalFileTime first, or use SystemTimeToTzSpecificLocalTime."
  - "If the FILETIME is before 1601 or extremely large, it fails with FALSE (ERROR_INVALID_PARAMETER 87)."
keywords: [convert, SYSTEMTIME, FILETIME]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FileTimeToSystemTime(
  const FILETIME *lpFileTime,
  LPSYSTEMTIME    lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileTime | <span class="sal sal-in">[in]</span> | const FILETIME* | Address of the FILETIME to convert |
| lpSystemTime | <span class="sal sal-out">[out]</span> | LPSYSTEMTIME | Place where the resulting SYSTEMTIME is written |

## Values

**[SYSTEMTIME fields, FILETIME Values →](/gwapi/en/api/filetimetosystemtime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `FILETIME` | A 64-bit count of 100-nanosecond intervals (0.0000001 seconds) since 1601-01-01 00:00 UTC, split into `dwLowDateTime` + `dwHighDateTime`. Not meant for humans to read; good for comparing/storing |
| `SYSTEMTIME` | A struct split into year, month, day, hour, minute, second, and millisecond. Easy for humans to read. `wDayOfWeek` 0=Sunday … 6=Saturday |
| **UTC** | The worldwide standard time. Myanmar time is UTC+06:30. Storing file times in UTC keeps them correct even if the country/timezone changes |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

`TRUE` on success. `FALSE` + `GetLastError()` on failure.

## Example

```c
FILETIME ft; GetSystemTimeAsFileTime(&ft);
SYSTEMTIME st;
if (FileTimeToSystemTime(&ft, &st))
    printf("%04u/%02u/%02u %02u:%02u:%02u UTC\n", st.wYear, st.wMonth,
           st.wDay, st.wHour, st.wMinute, st.wSecond);
```
