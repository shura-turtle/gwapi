---
name: SYSTEMTIME
header: minwinbase.h (Windows.h)
summary: >-
  Date-time broken into year/month/day/hour fields — easy for humans to read.
related: [GetLocalTime, GetSystemTimeAsFileTime, SystemTimeToFileTime, FileTimeToSystemTime]
last_updated: "2026-12-31"
---

FILETIME is for arithmetic, SYSTEMTIME for display/editing. GetSystemTime gives UTC, GetLocalTime gives local time.

## Definition

```c
typedef struct _SYSTEMTIME {
  WORD wYear;
  WORD wMonth;        // 1-12
  WORD wDayOfWeek;    // 0=Sunday
  WORD wDay;          // 1-31
  WORD wHour;         // 0-23
  WORD wMinute;
  WORD wSecond;
  WORD wMilliseconds;
} SYSTEMTIME;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `wYear / wMonth / wDay` | WORD | Year, month (1–12), day (1–31) |
| `wDayOfWeek` | WORD | 0=Sunday … 6=Saturday |
| `wHour / wMinute / wSecond` | WORD | Hour (0–23), minute, second |
| `wMilliseconds` | WORD | 0–999 |

## Pitfalls

- No timezone field — you must remember whether it is UTC or local.
- SystemTimeToFileTime ignores wDayOfWeek.
