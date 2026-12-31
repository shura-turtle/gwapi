---
name: WinHttpGetProxyForUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Finds which proxy to use for a URL via auto-proxy (PAC/WPAD).
why_use: >-
  To pick a proxy per the PAC script on an enterprise network.
related: [WinHttpGetIEProxyConfigForCurrentUser, WinHttpDetectAutoProxyConfigUrl, WinHttpOpen]
pitfalls:
  - "Free the strings in the returned WINHTTP_PROXY_INFO with GlobalFree."
  - "Downloading/running the PAC script can be slow — do not call on the UI thread."
keywords: [winhttp, proxy ရှာ, pac, wpad]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetProxyForUrl(
  HINTERNET                hSession,
  LPCWSTR                  lpcwszUrl,
  WINHTTP_AUTOPROXY_OPTIONS *pAutoProxyOptions,
  WINHTTP_PROXY_INFO       *pProxyInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle from WinHttpOpen |
| lpcwszUrl | <span class="sal sal-in">[in]</span> | LPCWSTR | URL string to find a proxy for |
| pAutoProxyOptions | <span class="sal sal-in">[in]</span> | WINHTTP_AUTOPROXY_OPTIONS | Address of the auto-proxy options struct (dwFlags, etc.) |
| pProxyInfo | <span class="sal sal-in">[in]</span> | WINHTTP_PROXY_INFO | Address of a struct that receives the proxy info — the API writes into it |

## Values

**[WINHTTP_AUTOPROXY_* / WINHTTP_AUTO_DETECT_TYPE_* Values →](/gwapi/en/api/winhttpgetproxyforurl/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `WINHTTP_PROXY_INFO` | Proxy info struct — dwAccessType, lpszProxy, lpszProxyBypass. Free its strings with GlobalFree |
| `WINHTTP_AUTOPROXY_OPTIONS` | Options struct for auto-proxy (PAC/WPAD) discovery — dwFlags, dwAutoDetectFlags, lpszAutoConfigUrl, etc. |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WINHTTP_AUTOPROXY_OPTIONS opt = {0};
opt.dwFlags = WINHTTP_AUTOPROXY_AUTO_DETECT;
opt.dwAutoDetectFlags = WINHTTP_AUTO_DETECT_TYPE_DHCP |
                        WINHTTP_AUTO_DETECT_TYPE_DNS_A;
WINHTTP_PROXY_INFO info = {0};
WinHttpGetProxyForUrl(session, L"https://example.com/", &opt, &info);
```

## Malicious usage

**Attacker view** — **Technique — Proxy evasion / WPAD abuse (MITRE ATT&CK T1090).** Malware uses this to find the enterprise proxy and get out; poisoned WPAD can send traffic to an attacker proxy.

**Defender view** — Unknown PAC URLs via WPAD/DHCP/DNS; sudden proxy setting changes.

Defense — disable/control WPAD and pin the PAC URL via GPO.
