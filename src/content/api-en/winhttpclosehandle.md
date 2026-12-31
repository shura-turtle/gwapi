---
name: WinHttpCloseHandle
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Closes a WinHTTP handle (session/connection/request). Do not use CloseHandle for these.
why_use: >-
  Close after use to avoid handle leaks — request → connection → session order.
related: [WinHttpOpen, WinHttpConnect, WinHttpOpenRequest]
pitfalls:
  - "Using a closed handle crashes/errors — set it to NULL after closing."
  - "Closing a parent handle breaks its children."
keywords: [winhttp, handle ပိတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCloseHandle(
  HINTERNET hInternet
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | The WinHTTP handle to close |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpCloseHandle(req);
WinHttpCloseHandle(conn);
WinHttpCloseHandle(session);
```
