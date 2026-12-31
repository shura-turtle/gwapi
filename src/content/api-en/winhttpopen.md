---
name: WinHttpOpen
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Opens a WinHTTP session. It looks like WinINet, but it is built for services — it is not tied to a user profile / IE settings.
why_use: >-
  Use this when a Windows service, SYSTEM account, or server-side program wants to send HTTP. For a simple desktop app, WinINet also works.
related: [WinHttpConnect, InternetOpenW]
pitfalls:
  - "Do not mix it up with WinINet — WinHTTP is for services, WinINet is for the desktop user. The handle is closed with WinHttpCloseHandle."
keywords: [winhttp, service http, session]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET WinHttpOpen(
  LPCWSTR pszAgentW,
  DWORD   dwAccessType,
  LPCWSTR pszProxyW,
  LPCWSTR pszProxyBypassW,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pszAgentW | <span class="sal sal-in">[in]</span> | LPCWSTR | User-Agent string |
| dwAccessType | <span class="sal sal-in">[in]</span> | DWORD | Normally `WINHTTP_ACCESS_TYPE_DEFAULT_PROXY` or `WINHTTP_ACCESS_TYPE_NO_PROXY` |
| pszProxyW | <span class="sal sal-in">[in]</span> | LPCWSTR | Normally `WINHTTP_NO_PROXY_NAME` (NULL) |
| pszProxyBypassW | <span class="sal sal-in">[in]</span> | LPCWSTR | Normally `WINHTTP_NO_PROXY_BYPASS` (NULL) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `WINHTTP_FLAG_ASYNC` if you want async, normally `0` |

## Values

**[dwAccessType, dwFlags Values →](/gwapi/en/api/winhttpopen/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `HINTERNET` | Handle of a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

A session handle on success, `NULL` + `GetLastError()` on failure.

## Example

```c
HINTERNET h = WinHttpOpen(L"gwapi/1.0",
    WINHTTP_ACCESS_TYPE_DEFAULT_PROXY,
    WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0);
if (!h) printf("fail: %lu\n", GetLastError());
```



## Malicious usage

**Attacker view** — **Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001).** `WinHttpOpen` is the function that starts a WinHTTP session, and because it is designed for services and background processes, malware can connect to C2 even when no user is logged in. Unlike WinINet, proxy settings are not taken automatically from the browser; you set them yourself — so an attacker may also be trying to skip the proxy and go straight out. The User-Agent can be spoofed too.

**Defender view** — Look for connections that skip the proxy and go straight out in Sysmon Event ID 3 (NetworkConnect) and the firewall log. If a binary posing as a service process or system process is producing web traffic, be suspicious.

Defense — block direct egress at the firewall and only allow traffic through the proxy.
