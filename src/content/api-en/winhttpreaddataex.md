---
name: WinHttpReadDataEx
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows 10 build 20348+
summary: >-
  Newer version of WinHttpReadData — takes extra flags/property and returns the error code directly.
why_use: >-
  Use only when you need advanced read control (e.g. HTTP/2/3 streams). Normally WinHttpReadData is enough.
related: [WinHttpReadData, WinHttpQueryDataAvailable]
pitfalls:
  - "The return value is not BOOL — it is a DWORD error code (`ERROR_SUCCESS` = 0 means success)."
  - "Not present on older Windows — check with GetProcAddress before using it."
keywords: [winhttp, body ဖတ်, readdataex]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WinHttpReadDataEx(
  HINTERNET  hRequest,
  LPVOID     lpBuffer,
  DWORD      dwNumberOfBytesToRead,
  LPDWORD    lpdwNumberOfBytesRead,
  ULONGLONG  ullFlags,
  DWORD      cbProperty,
  const void *pvProperty
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; ReceiveResponse must have completed |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the data — the API writes body bytes into it |
| dwNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Size of the buffer in bytes |
| lpdwNumberOfBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | Address of a DWORD that receives how many bytes were actually read |
| ullFlags | <span class="sal sal-in">[in]</span> | ULONGLONG | Read flags — normally 0 |
| cbProperty | <span class="sal sal-in">[in]</span> | DWORD | Size of pvProperty in bytes. Optional — 0 if no property |
| pvProperty | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Extra property data. Optional — NULL if none |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `ULONGLONG` | 64-bit unsigned integer |

## Return value

`ERROR_SUCCESS` (0) on success; otherwise the Win32 error code directly.

## Example

```c
char buf[8192]; DWORD got = 0;
DWORD err = WinHttpReadDataEx(req, buf, sizeof(buf), &got, 0, 0, NULL);
if (err == ERROR_SUCCESS && got > 0) { /* use buf */ }
```
