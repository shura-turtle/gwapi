---
name: WinHttpGetDefaultProxyConfiguration
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Reads the machine-wide default WinHTTP proxy configuration (set with netsh winhttp).
why_use: >-
  To inspect the default proxy services will use.
related: [WinHttpOpen, WinHttpGetIEProxyConfigForCurrentUser]
pitfalls:
  - "This is not the IE user setting — it is the machine default (WinHttpSetDefaultProxyConfiguration / netsh)."
  - "Free the returned strings with GlobalFree."
keywords: [winhttp, default proxy, netsh]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetDefaultProxyConfiguration(
  WINHTTP_PROXY_INFO *pProxyInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pProxyInfo | <span class="sal sal-in">[in]</span> | WINHTTP_PROXY_INFO | Address of a struct that receives the proxy info — the API writes into it |

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `WINHTTP_PROXY_INFO` | Proxy info struct — dwAccessType, lpszProxy, lpszProxyBypass. Free its strings with GlobalFree |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WINHTTP_PROXY_INFO info = {0};
WinHttpGetDefaultProxyConfiguration(&info);
```
