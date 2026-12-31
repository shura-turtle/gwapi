---
name: WinHttpSetTimeouts
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Sets the four timeouts (resolve/connect/send/receive) at once, in milliseconds.
why_use: >-
  To stop the program hanging on a slow connection.
related: [WinHttpSetOption, WinHttpOpen]
pitfalls:
  - "0 means no timeout (wait forever) — careful."
  - "Set on the session, it affects later requests too."
keywords: [winhttp, timeout]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetTimeouts(
  HINTERNET hInternet,
  int       nResolveTimeout,
  int       nConnectTimeout,
  int       nSendTimeout,
  int       nReceiveTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle (normally) |
| nResolveTimeout | <span class="sal sal-in">[in]</span> | int | DNS resolve timeout in ms |
| nConnectTimeout | <span class="sal sal-in">[in]</span> | int | TCP connect timeout in ms |
| nSendTimeout | <span class="sal sal-in">[in]</span> | int | Send timeout in ms |
| nReceiveTimeout | <span class="sal sal-in">[in]</span> | int | Receive timeout in ms |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpSetTimeouts(session, 5000, 5000, 10000, 10000);
```
