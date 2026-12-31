---
name: FILETIME
header: minwinbase.h (Windows.h)
summary: >-
  64-bit time as 100-nanosecond intervals since 1601-01-01 UTC.
related: [GetSystemTimeAsFileTime, FileTimeToSystemTime, SystemTimeToFileTime, CompareFileTime, GetFileTime]
last_updated: "2026-12-31"
---

File times and APIs like GetSystemTimeAsFileTime use this format. Convertible to SYSTEMTIME.

## Definition

```c
typedef struct _FILETIME {
  DWORD dwLowDateTime;
  DWORD dwHighDateTime;
} FILETIME;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwLowDateTime` | DWORD | Low 32 bits of the 64-bit value |
| `dwHighDateTime` | DWORD | High 32 bits of the 64-bit value |

## Pitfalls

- Combine both parts into a ULARGE_INTEGER/int64 before math — comparing parts separately is wrong.
- Not the Unix epoch (1970) — the difference is 11644473600 seconds.
- The time is UTC — use FileTimeToLocalFileTime for local display.
