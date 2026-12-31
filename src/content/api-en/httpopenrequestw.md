---
name: HttpOpenRequestW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Prepares an HTTP request — GET/POST, the URL path, and whether it is HTTPS are set here. Actually sending it is HttpSendRequestW.
why_use: >-
  The third step of the WinINet HTTP chain. Build the request, then send it.
related: [InternetConnectW, HttpSendRequestW]
pitfalls:
  - "For HTTPS, forgetting INTERNET_FLAG_SECURE makes it go as plain HTTP and fail on port 443."
keywords: [wininet, http request, get, post]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET HttpOpenRequestW(
  HINTERNET hConnect,
  LPCWSTR   lpszVerb,
  LPCWSTR   lpszObjectName,
  LPCWSTR   lpszVersion,
  LPCWSTR   lpszReferrer,
  LPCWSTR   *lplpszAcceptTypes,
  DWORD     dwFlags,
  DWORD_PTR dwContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConnect | <span class="sal sal-in">[in]</span> | HINTERNET | Handle to the server connection — from InternetConnectW |
| lpszVerb | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | `L"GET"` / `L"POST"`. NULL means GET |
| lpszObjectName | <span class="sal sal-in">[in]</span> | LPCWSTR | URL path. For example `L"/index.html"` |
| lpszVersion | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` (HTTP/1.1) |
| lpszReferrer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` |
| lplpszAcceptTypes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR* | Normally `NULL` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `INTERNET_FLAG_SECURE` for HTTPS |
| dwContext | <span class="sal sal-in">[in]</span> | DWORD_PTR | Normally `0` |

## Values

**[dwFlags Values →](/gwapi/en/api/httpopenrequestw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hConnect`** — handle to an internet session/connection/request. Obtained from: InternetConnectW. Required access: only what was requested when it was opened.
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

On success, a request handle; on failure, `NULL` + `GetLastError()`.

## Example

```c
HINTERNET req = HttpOpenRequestW(c, L"GET", L"/",
    NULL, NULL, NULL, INTERNET_FLAG_SECURE, 0);
```



## Malicious usage

**Attacker view** — **Technique — preparing a C2 request (MITRE ATT&CK T1071.001).** `HttpOpenRequestW` is the step that sets the HTTP request's method (GET/POST) and path, so malware uses it to prepare a beacon disguised as a GET request, or to put stolen data into a POST body for sending. Information such as a machine ID is often hidden in the URL path, so in proxy logs the URL looks long and random. Headers can also be adjusted to impersonate a browser.

**Defender view** — Look in proxy logs for long, random-looking URL paths, unusual header ordering, and beacon patterns repeatedly requesting the same path at intervals. Correlate the process with Sysmon Event ID 3.

Defense — inspect URL patterns with a TLS-inspecting proxy and alert on beacon-like requests.
