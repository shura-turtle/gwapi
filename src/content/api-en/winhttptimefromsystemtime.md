---
name: WinHttpTimeFromSystemTime
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Converts a SYSTEMTIME to an HTTP date string (RFC 1123), e.g. `Sun, 06 Nov 1994 08:49:37 GMT`.
why_use: >-
  To build date strings for headers like If-Modified-Since / Expires.
related: [WinHttpTimeToSystemTime, WinHttpAddRequestHeaders]
pitfalls:
  - "The time must be GMT (UTC) — local time gives a wrong result."
  - "The buffer must hold at least `WINHTTP_TIME_FORMAT_BUFSIZE` (62) characters."
keywords: [winhttp, http date, gmt]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpTimeFromSystemTime(
  const SYSTEMTIME *pst,
  LPWSTR            pwszTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pst | <span class="sal sal-in">[in]</span> | SYSTEMTIME | Address of the SYSTEMTIME struct to convert (GMT) |
| pwszTime | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the HTTP date string — the API writes into it (at least 62 characters) |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a writable Unicode string buffer; the API writes text into it |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `SYSTEMTIME` | Date/time struct split into year/month/day/hour fields, taken as given |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
SYSTEMTIME st; GetSystemTime(&st);
WCHAR buf[WINHTTP_TIME_FORMAT_BUFSIZE];
WinHttpTimeFromSystemTime(&st, buf);
```
