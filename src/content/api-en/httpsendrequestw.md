---
name: HttpSendRequestW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Actually sends a prepared HTTP request. Headers and the POST body are supplied here. The response is then read with InternetReadFile.
why_use: >-
  The last step of the WinINet chain. Only after this do you get the server's reply.
related: [HttpOpenRequestW, WinHttpSendRequest]
pitfalls:
  - "A successful send does not mean HTTP 200 — check the status code separately with HttpQueryInfo."
keywords: [wininet, send http, post body]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL HttpSendRequestW(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  LPVOID    lpOptional,
  DWORD     dwOptionalLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Handle to the HTTP request — from HttpOpenRequestW |
| lpszHeaders | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Extra headers. `NULL` if none |
| dwHeadersLength | <span class="sal sal-in">[in]</span> | DWORD | Header length. -1 means treat it as null-terminated |
| lpOptional | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | POST body data. `NULL` for GET |
| dwOptionalLength | <span class="sal sal-in">[in]</span> | DWORD | Body size |

## Values

**[Main HTTP status codes — Values →](/gwapi/en/api/httpsendrequestw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hRequest`** — handle to an internet session/connection/request. Obtained from: HttpOpenRequestW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle to a WinINet/WinHTTP session/connection/request. Close it with InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()`.

## Example

```c
if (!HttpSendRequestW(req, NULL, 0, NULL, 0)) {
    printf("send fail: %lu\n", GetLastError());
}
/* Now read the response with InternetReadFile(req, ...) */
```



## Malicious usage

**Attacker view** — **Technique — sending a C2 beacon / exfiltration (MITRE ATT&CK T1071.001, T1041).** `HttpSendRequestW` is the step that actually sends a prepared HTTP request, so beacon signals and stolen data leave through here. With HTTPS they cannot be read in transit, and a proxy only sees the destination domain. Malware runs its cycle of sending requests at intervals and reading commands from the server's reply through this function.

**Defender view** — In proxy logs, requests to the same domain at regular intervals (regular on average even with jitter), and sudden increases in bytes-out volume. Correlate the process with Sysmon Event ID 22 (DNSQuery) and Event ID 3 (NetworkConnect).

Defense — use an egress proxy with TLS inspection and alert on beacon patterns and abnormal upload volumes.
