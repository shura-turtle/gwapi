---
name: WinHttpAddRequestHeaders
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Adds/replaces/removes request headers — call before sending.
why_use: >-
  To add custom headers (Authorization, Content-Type, User-Agent, etc.).
related: [WinHttpOpenRequest, WinHttpSendRequest, WinHttpQueryHeaders]
pitfalls:
  - "Header text must look like `L\"Name: value\\r\\n\"` — missing colon/CRLF usually errors."
  - "REPLACE with no value deletes the header."
keywords: [winhttp, header ထည့်, authorization]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpAddRequestHeaders(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  DWORD     dwModifiers
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; not yet sent |
| lpszHeaders | <span class="sal sal-in">[in]</span> | LPCWSTR | Header text to add, e.g. `L"Content-Type: application/json\r\n"` |
| dwHeadersLength | <span class="sal sal-in">[in]</span> | DWORD | Length of the header string in characters. -1 means null-terminated |
| dwModifiers | <span class="sal sal-in">[in]</span> | DWORD | `WINHTTP_ADDREQ_FLAG_*` — ADD / REPLACE / ADD_IF_NEW, etc. See the Values page |

## Values

**[dwModifiers — WINHTTP_ADDREQ_FLAG_* Values →](/gwapi/en/api/winhttpaddrequestheaders/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpAddRequestHeaders(req,
    L"Content-Type: application/json\r\n", -1,
    WINHTTP_ADDREQ_FLAG_ADD);
```

## Malicious usage

**Attacker view** — **Technique — C2 header spoofing (MITRE ATT&CK T1071.001).** Spoofing a browser User-Agent and hiding C2 tokens/data in custom headers happens here.

**Defender view** — User-Agent that does not match the process/TLS fingerprint; base64-like data in custom headers.

Defense — header anomaly checks at the proxy; alert on UA/process mismatch.
