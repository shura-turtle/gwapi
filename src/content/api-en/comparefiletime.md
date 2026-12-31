---
name: CompareFileTime
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Compares two FILETIMEs to see which came first. -1 if the first is
  earlier, 0 if equal, 1 if later.
why_use: >-
  To check which of two files is newer, or whether a cache has expired.
  You could compare the 64-bit numbers yourself, but this is clearer.
related: [GetSystemTimeAsFileTime, FileTimeToSystemTime, GetFileInformationByHandle]
pitfalls:
  - "The return is only -1/0/1, not the size of the difference. To know how far apart they are, convert to 64-bit integers and subtract."
  - "Both must be UTC FILETIMEs for the comparison to be correct. Mixing in a local-time conversion gives wrong results."
keywords: [compare, newer, older]
last_updated: "2026-12-30"
---

## Prototype

```c
LONG CompareFileTime(
  const FILETIME *lpFileTime1,
  const FILETIME *lpFileTime2
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileTime1 | <span class="sal sal-in">[in]</span> | const FILETIME* | The first time |
| lpFileTime2 | <span class="sal sal-in">[in]</span> | const FILETIME* | The second time |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Return values

| Value | Meaning |
|---|---|
| `-1` | The first is earlier (older) |
| `0` | They are equal |
| `1` | The first is later (newer) |

## Terms

| Term | Explanation |
|---|---|
| `FILETIME` | A 64-bit count of 100-nanosecond intervals (0.0000001 seconds) since 1601-01-01 00:00 UTC, split into `dwLowDateTime` + `dwHighDateTime`. Not for humans to read; good for comparing and storing |
| `LONG` | 32-bit signed integer (for returning -1, 0, 1) |

## Return value

Returns -1 / 0 / 1. It does not fail (given valid parameters).

## Example

```c
FILETIME now; GetSystemTimeAsFileTime(&now);
/* fileTime was obtained from a file */
int c = CompareFileTime(&fileTime, &now);
if (c < 0) printf("file is older than now\n");
```
