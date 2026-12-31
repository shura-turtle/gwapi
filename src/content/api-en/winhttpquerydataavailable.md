---
name: WinHttpQueryDataAvailable
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Asks how many body bytes are available to read right now.
why_use: >-
  To size a buffer before reading, or to wait for data.
related: [WinHttpReadData, WinHttpReceiveResponse]
pitfalls:
  - "0 means the body is finished or data has not arrived yet — in async mode wait for the callback."
  - "This can block — it may wait when no data is ready."
keywords: [winhttp, data ရှိလား, body အရွယ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryDataAvailable(
  HINTERNET hRequest,
  LPDWORD   lpdwNumberOfBytesAvailable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; ReceiveResponse must have completed |
| lpdwNumberOfBytesAvailable | <span class="sal sal-out">[out]</span> | LPDWORD | Address of a DWORD that receives the number of bytes available |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD avail = 0;
if (WinHttpQueryDataAvailable(req, &avail) && avail > 0) { /* read */ }
```
