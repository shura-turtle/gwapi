---
name: WinHttpGetIEProxyConfigForCurrentUser
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Reads the current user's IE/WinINet proxy settings — WinHTTP does not take them automatically, so fetch them yourself.
why_use: >-
  When a desktop app wants to follow the browser proxy settings. In a service there is no user, so it usually fails.
related: [WinHttpGetProxyForUrl, WinHttpOpen]
pitfalls:
  - "Free the returned strings with GlobalFree."
  - "Called from a SYSTEM service it often fails — no user profile."
keywords: [winhttp, ie proxy, browser setting]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetIEProxyConfigForCurrentUser(
  WINHTTP_CURRENT_USER_IE_PROXY_CONFIG *pProxyConfig
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pProxyConfig | <span class="sal sal-in">[in]</span> | WINHTTP_CURRENT_USER_IE_PROXY_CONFIG | Address of a struct that receives the proxy settings — the API writes into it |

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `WINHTTP_CURRENT_USER_IE_PROXY_CONFIG` | Struct with the current user's IE/WinINet proxy settings — fAutoDetect, lpszAutoConfigUrl, lpszProxy, lpszProxyBypass |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WINHTTP_CURRENT_USER_IE_PROXY_CONFIG cfg = {0};
if (WinHttpGetIEProxyConfigForCurrentUser(&cfg)) {
    /* cfg.lpszProxy စသည် သုံး၊ ပြီးရင် GlobalFree */
}
```

## Malicious usage

**Attacker view** — **Technique — Proxy-aware C2.** Malware reads the user's proxy settings and exits through that proxy, looking like normal browser traffic in firewall logs.

**Defender view** — A non-browser process going through the proxy to an unknown host.

Defense — check process/User-Agent in proxy logs.
