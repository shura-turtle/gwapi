---
name: WinHttpQueryHeaders
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Reads response (or request) headers — status code, content-type, cookies, etc.
why_use: >-
  Essential for checking the status code and reading header values.
related: [WinHttpReceiveResponse, WinHttpAddRequestHeaders]
pitfalls:
  - "If the buffer is too small you get `ERROR_INSUFFICIENT_BUFFER` and lpdwBufferLength receives the needed size — ask the size first with a NULL buffer."
  - "To get the status code as a number, add `WINHTTP_QUERY_FLAG_NUMBER`."
keywords: [winhttp, header ဖတ်, status code]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryHeaders(
  HINTERNET hRequest,
  DWORD     dwInfoLevel,
  LPCWSTR   pwszName,
  LPVOID    lpBuffer,
  LPDWORD   lpdwBufferLength,
  LPDWORD   lpdwIndex
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; ReceiveResponse must have completed |
| dwInfoLevel | <span class="sal sal-in">[in]</span> | DWORD | Which header: a `WINHTTP_QUERY_*` value plus modifier flags. See the Values page |
| pwszName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Custom header name. Optional — `WINHTTP_HEADER_NAME_BY_INDEX` (NULL) when dwInfoLevel already names it |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Buffer that receives the header value — the API writes into it. Optional — `WINHTTP_NO_OUTPUT_BUFFER` (NULL) to only ask the size |
| lpdwBufferLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On entry the buffer size; on return it receives the actual/needed size |
| lpdwIndex | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Header index when several headers share a name. Optional — normally `WINHTTP_NO_HEADER_INDEX` (NULL) |

## Values

**[dwInfoLevel — WINHTTP_QUERY_* Values →](/gwapi/en/api/winhttpqueryheaders/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD status = 0, size = sizeof(status);
WinHttpQueryHeaders(req,
    WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER,
    WINHTTP_HEADER_NAME_BY_INDEX, &status, &size,
    WINHTTP_NO_HEADER_INDEX);
```

## Malicious usage

**Attacker view** — **Technique — C2 check-in (MITRE ATT&CK T1071.001).** Beacons use this to check for status 200 before reading commands. C2 data is also hidden in Set-Cookie / custom headers.

**Defender view** — Regular polling of an unknown host that only checks status, in proxy logs.

Defense — alert on destination reputation and beacon intervals.
