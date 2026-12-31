---
name: InternetConnectW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Opens a connection from a WinINet session to a server. For HTTP, requests are then sent over this connection.
why_use: >-
  The second step after InternetOpenW. The server name and port are given here.
related: [InternetOpenW, HttpOpenRequestW]
pitfalls:
  - "For HTTPS you need port 443 plus INTERNET_FLAG_SECURE in HttpOpenRequestW. It is not finished here."
keywords: [wininet, connect server, http]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET InternetConnectW(
  HINTERNET     hInternet,
  LPCWSTR       lpszServerName,
  INTERNET_PORT nServerPort,
  LPCWSTR       lpszUserName,
  LPCWSTR       lpszPassword,
  DWORD         dwService,
  DWORD         dwFlags,
  DWORD_PTR     dwContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Handle to the internet session — from InternetOpenW |
| lpszServerName | <span class="sal sal-in">[in]</span> | LPCWSTR | Server name. For example `L"example.com"` (without https://) |
| nServerPort | <span class="sal sal-in">[in]</span> | INTERNET_PORT | HTTP `80` / HTTPS `443`, or `INTERNET_DEFAULT_HTTP_PORT` |
| lpszUserName / lpszPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Only if login is needed. Normally `NULL` |
| dwService | <span class="sal sal-in">[in]</span> | DWORD | `INTERNET_SERVICE_HTTP` for HTTP |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |
| dwContext | <span class="sal sal-in">[in]</span> | DWORD_PTR | Normally `0` |

## Values

**[dwService, nServerPort Values →](/gwapi/en/api/internetconnectw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hInternet`** — handle to an internet session/connection/request. Obtained from: InternetOpenW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle to a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `DWORD_PTR` | An integer the same size as a pointer |
| **Context** | All of a thread's CPU register values bundled together. Used to see or change where a stopped thread is |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, a connection handle; on failure, `NULL` + `GetLastError()`.

## Example

```c
HINTERNET c = InternetConnectW(h, L"example.com",
    INTERNET_DEFAULT_HTTPS_PORT, NULL, NULL,
    INTERNET_SERVICE_HTTP, 0, 0);
```



## Malicious usage

**Attacker view** — **Technique — connecting to a C2 server (MITRE ATT&CK T1071.001).** `InternetConnectW` is the step that connects from a WinINet session to a specified server (usually the attacker's C2 domain). The domain may be hard-coded, or a DGA (domain generation algorithm) may generate fresh domains daily and try connecting to see if any works — this evades blocklists. It can also connect to an FTP service, so it can be a channel for sending out stolen data.

**Defender view** — In Sysmon Event ID 22 (DNSQuery), many consecutive queries for random-letter domains with most failing is a DGA signal. Also check proxy logs for unknown domains and newly registered domains.

Defense — use DNS filtering to block newly registered domains and monitor DNS query logs.
