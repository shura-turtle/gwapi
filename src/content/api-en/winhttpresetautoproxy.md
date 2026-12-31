---
name: WinHttpResetAutoProxy
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows 8+
summary: >-
  Resets auto-proxy cache/state — forces proxy rediscovery after a network change.
why_use: >-
  To fix a stale proxy after a laptop changes networks.
related: [WinHttpGetProxyForUrl, WinHttpDetectAutoProxyConfigUrl]
pitfalls:
  - "Needs a session handle — WinHttpOpen first if you have none."
  - "Flags choose clearing cache vs resetting all state. See the Values page."
keywords: [winhttp, proxy reset, cache]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpResetAutoProxy(
  HINTERNET hSession,
  DWORD     dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle from WinHttpOpen |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Reset kind — `WINHTTP_RESET_*`. See the Values page |

## Values

**[dwFlags — WINHTTP_RESET_* Values →](/gwapi/en/api/winhttpresetautoproxy/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpResetAutoProxy(session, WINHTTP_RESET_ALL);
```
