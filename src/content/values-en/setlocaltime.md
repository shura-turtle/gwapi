---
title: "SetLocalTime values"
api: "SetLocalTime"
slug_ref: "setlocaltime"
---

All the values used on this page are collected here — no need to look elsewhere.

## SYSTEMTIME fields

| Field | Value range | Meaning |
|---|---|---|
| `wYear` | 1601 – 30827 | Year |
| `wMonth` | 1 – 12 | Month |
| `wDayOfWeek` | 0 – 6 | 0=Sunday … 6=Saturday |
| `wDay` | 1 – 31 | Day |
| `wHour` | 0 – 23 | Hour |
| `wMinute` | 0 – 59 | Minute |
| `wSecond` | 0 – 59 | Second |
| `wMilliseconds` | 0 – 999 | Millisecond |

## FILETIME

| Item | Value |
|---|---|
| Start point (epoch) | 1601-01-01 00:00:00 UTC |
| One unit | 100 nanoseconds = 0.0000001 seconds |
| 1 second | 10,000,000 units |
| 1 day | 864,000,000,000 units |

| Error | Hex | Meaning |
|---|---|---|
| `ERROR_PRIVILEGE_NOT_HELD` | `0x522 (1314)` | Does not have the SE_SYSTEMTIME_NAME privilege (not admin) |
| `ERROR_INVALID_PARAMETER` | `0x57 (87)` | The date/time is invalid |
