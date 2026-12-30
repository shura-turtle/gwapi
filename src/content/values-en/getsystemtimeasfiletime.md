---
title: "GetSystemTimeAsFileTime values"
api: "GetSystemTimeAsFileTime"
slug_ref: "getsystemtimeasfiletime"
---

All the values used on this page are collected here — no need to look anywhere else.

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
| Epoch (starting point) | 1601-01-01 00:00:00 UTC |
| One unit | 100 nanoseconds = 0.0000001 seconds |
| 1 second | 10,000,000 units |
| 1 day | 864,000,000,000 units |
