---
name: InternetOpenW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Opens a WinINet session. The first step of the API set for using HTTP/FTP easily, like a browser.
why_use: >-
  Use it when a desktop app wants to send HTTP requests easily. But it should not be used inside a Windows service — WinINet is tied to each user's IE settings. For a service, use WinHTTP.
related: [InternetConnectW, WinHttpOpen]
pitfalls:
  - "Do not use WinINet in a service / under the SYSTEM account — proxy settings and cache are tied to the user profile. For services, use WinHttpOpen."
  - "Close it with InternetCloseHandle when done."
keywords: [wininet, easy http, internetopen]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET InternetOpenW(
  LPCWSTR lpszAgent,
  DWORD   dwAccessType,
  LPCWSTR lpszProxy,
  LPCWSTR lpszProxyBypass,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszAgent | <span class="sal sal-in">[in]</span> | LPCWSTR | User-Agent string. For example `L"gwapi/1.0"` |
| dwAccessType | <span class="sal sal-in">[in]</span> | DWORD | Normally `INTERNET_OPEN_TYPE_PRECONFIG` — use the system proxy settings |
| lpszProxy | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Only if you want to specify a proxy. Normally `NULL` |
| lpszProxyBypass | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |

## Values

**[dwAccessType, dwFlags Values →](/gwapi/en/api/internetopenw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `HINTERNET` | Handle to a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, an `HINTERNET` handle; on failure, `NULL` + `GetLastError()` (WinINet is not Winsock, so just GetLastError).

## Example

```c
HINTERNET h = InternetOpenW(L"gwapi/1.0",
    INTERNET_OPEN_TYPE_PRECONFIG, NULL, NULL, 0);
if (!h) printf("fail: %lu\n", GetLastError());
```



## Malicious usage

**Attacker view** — **Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001).** `InternetOpenW` starts a WinINet session, and malware heavily uses WinINet for HTTP/HTTPS C2 because, like a browser, it automatically follows proxy settings, so it can often get out even inside a corporate network. The User-Agent string can be set to anything, so it can impersonate a normal browser. This function only starts the session; the real danger is in the requests that follow.

**Defender view** — In proxy logs, unusual User-Agents and non-browser processes sending HTTP requests. In Sysmon Event ID 3 (NetworkConnect), correlate the process name with the destination.

Defense — enable proxy authentication and checks by User-Agent / process, and monitor web traffic from non-browser processes.
