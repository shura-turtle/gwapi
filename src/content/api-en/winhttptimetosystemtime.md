---
name: WinHttpTimeToSystemTime
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Converts an HTTP date string back to a SYSTEMTIME — the reverse of TimeFromSystemTime.
why_use: >-
  To parse a server's Date / Last-Modified header into a date.
related: [WinHttpTimeFromSystemTime, WinHttpQueryHeaders]
pitfalls:
  - "The result is GMT — convert separately if you need local time."
keywords: [winhttp, http date, parse]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpTimeToSystemTime(
  LPCWSTR    pwszTime,
  SYSTEMTIME *pst
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pwszTime | <span class="sal sal-in">[in]</span> | LPCWSTR | HTTP date string |
| pst | <span class="sal sal-in">[in]</span> | SYSTEMTIME | Address of a SYSTEMTIME struct that receives the date — the API writes into it |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `SYSTEMTIME` | Date/time struct split into year/month/day/hour fields, taken as given |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
SYSTEMTIME st;
WinHttpTimeToSystemTime(L"Sun, 06 Nov 1994 08:49:37 GMT", &st);
```
