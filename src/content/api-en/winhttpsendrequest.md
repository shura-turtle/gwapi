---
name: WinHttpSendRequest
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Sends a WinHTTP request. But unlike WinINet — after sending, you must also call WinHttpReceiveResponse before the response starts arriving.
why_use: >-
  In the WinHTTP chain, WinHttpOpenRequest builds the request (later in the catalog), this sends it, and WinHttpReceiveResponse receives the response.
related: [WinHttpConnect, HttpSendRequestW]
pitfalls:
  - "Without calling WinHttpReceiveResponse you cannot read the response — the main place it differs from WinINet."
  - "dwTotalLength is the total body size — when sending in chunks, give this correctly."
keywords: [winhttp, send request, response]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WinHttpSendRequest(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  LPVOID    lpOptional,
  DWORD     dwOptionalLength,
  DWORD     dwTotalLength,
  DWORD_PTR dwContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Handle of the HTTP request — from WinHttpOpenRequest |
| lpszHeaders | <span class="sal sal-in">[in]</span> | LPCWSTR | Extra headers. If none, `WINHTTP_NO_ADDITIONAL_HEADERS` |
| dwHeadersLength | <span class="sal sal-in">[in]</span> | DWORD | Header length. -1 = null-terminated |
| lpOptional | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | POST body. If none, `WINHTTP_NO_REQUEST_DATA` |
| dwOptionalLength | <span class="sal sal-in">[in]</span> | DWORD | Size of the body sent this time |
| dwTotalLength | <span class="sal sal-in">[in]</span> | DWORD | Total body size |
| dwContext | <span class="sal sal-in">[in]</span> | DWORD_PTR | Normally `0` |

## Values

**[Key HTTP status code Values →](/gwapi/en/api/winhttpsendrequest/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hRequest`** — an internet session/connection/request handle. Where it comes from: WinHttpOpenRequest. Required access: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `DWORD_PTR` | An integer the same size as a pointer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Context** | All of a thread's CPU register values collected together. Used to know/change where a stopped thread is |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!WinHttpSendRequest(req, WINHTTP_NO_ADDITIONAL_HEADERS, 0,
        WINHTTP_NO_REQUEST_DATA, 0, 0, 0)) {
    printf("send fail: %lu\n", GetLastError());
}
/* must call next: */
WinHttpReceiveResponse(req, NULL);
```



## Malicious usage

**Attacker view** — **Technique — C2 beacon / exfiltration (MITRE ATT&CK T1071.001, T1041).** `WinHttpSendRequest` is the step that actually sends the WinHTTP request, so the beacon and stolen data leave through here. With HTTPS the content cannot be seen on the way. Malware running as a service can keep sending beacons at intervals even when no user is present, so it stands out in night-time traffic. Jitter is often added to hide the regularity of the timing.

**Defender view** — Regularly spaced request patterns, out-of-hours traffic, and bytes-out volume in the proxy/firewall log. Read Sysmon Event ID 3 (NetworkConnect) and Event ID 22 (DNSQuery) together with the process name, and check the service binary's location too.

Defense — force egress through the proxy and alert on beacon patterns and out-of-hours uploads.
