---
name: WinHttpConnect
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Builds a connection handle for one server from a WinHTTP session. The actual TCP connection only happens when a request is sent.
why_use: >-
  The second step in the WinHTTP chain. You give the server name and port.
related: [WinHttpOpen, WinHttpSendRequest]
pitfalls:
  - "This only builds a handle — even if the server does not exist, this step tends to succeed. The error shows up at the send step."
keywords: [winhttp, connect to server]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET WinHttpConnect(
  HINTERNET     hSession,
  LPCWSTR       pswzServerName,
  INTERNET_PORT nServerPort,
  DWORD         dwReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | Handle of the WinHTTP session — from WinHttpOpen |
| pswzServerName | <span class="sal sal-in">[in]</span> | LPCWSTR | Server name. For example `L"example.com"` |
| nServerPort | <span class="sal sal-in">[in]</span> | INTERNET_PORT | `INTERNET_DEFAULT_HTTPS_PORT`, etc. |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | Always `0` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### nServerPort — default ports

| Name | Hex | Meaning |
|---|---|---|
| `INTERNET_DEFAULT_HTTP_PORT` | `0x50 (80)` | HTTP |
| `INTERNET_DEFAULT_HTTPS_PORT` | `0x01BB (443)` | HTTPS |
| `INTERNET_DEFAULT_PORT` | `0x0 (0)` | Default according to the scheme |

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hSession`** — an internet session/connection/request handle. Where it comes from: WinHttpOpen. Required access: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

A connection handle on success, `NULL` + `GetLastError()` on failure.

## Example

```c
HINTERNET c = WinHttpConnect(h, L"example.com",
    INTERNET_DEFAULT_HTTPS_PORT, 0);
```



## Malicious usage

**Attacker view** — **Technique — connecting to a C2 server (MITRE ATT&CK T1071.001).** `WinHttpConnect` is the step that connects from a WinHTTP session to the attacker's C2 server. The domain may be hardcoded, or it may try connecting one by one to a list of DGA-generated domains. Using an IP address directly leaves nothing in the DNS log and can skip proxy inspection, making it harder for a defender.

**Defender view** — Many random DGA-like domains failing in Sysmon Event ID 22 (DNSQuery), and connecting directly to an IP with no DNS in Event ID 3 (NetworkConnect). Check unknown IPs and foreign hosting in the firewall log.

Defense — restrict direct-IP egress and keep DNS filtering and domain reputation checking on.
