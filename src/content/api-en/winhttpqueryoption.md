---
name: WinHttpQueryOption
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Reads an option value back from a handle — the pair of SetOption.
why_use: >-
  To inspect current timeout/proxy/TLS settings.
related: [WinHttpSetOption]
pitfalls:
  - "If the buffer is too small, lpdwBufferLength receives the needed size."
  - "Some options are query-only and cannot be set (e.g. handle type)."
keywords: [winhttp, option ဖတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryOption(
  HINTERNET hInternet,
  DWORD     dwOption,
  LPVOID    lpBuffer,
  LPDWORD   lpdwBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | A session / connection / request handle |
| dwOption | <span class="sal sal-in">[in]</span> | DWORD | Which option: a `WINHTTP_OPTION_*` value. See the Values page |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Buffer that receives the option value — the API writes into it. Optional — NULL to only ask the size |
| lpdwBufferLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On entry the buffer size; on return it receives the actual/needed size |

## Values

**[dwOption — WINHTTP_OPTION_* Values →](/gwapi/en/api/winhttpqueryoption/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD type = 0, size = sizeof(type);
WinHttpQueryOption(req, WINHTTP_OPTION_HANDLE_TYPE, &type, &size);
```
