---
name: WinHttpCreateUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Builds a URL string back from URL_COMPONENTS parts — the reverse of CrackUrl.
why_use: >-
  To build a new URL after changing host/path, or to construct a redirect URL.
related: [WinHttpCrackUrl]
pitfalls:
  - "If the buffer is too small it returns FALSE and lpdwUrlLength receives the needed length."
  - "Incomplete parts can produce a malformed URL."
keywords: [winhttp, url ဆောက်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCreateUrl(
  LPURL_COMPONENTS lpUrlComponents,
  DWORD            dwFlags,
  LPWSTR           pwszUrl,
  LPDWORD          lpdwUrlLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUrlComponents | <span class="sal sal-in">[in]</span> | URL_COMPONENTS | Struct holding the URL parts |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flags — `ICU_ESCAPE`, etc. See the Values page |
| pwszUrl | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the URL string — the API writes into it. Optional — NULL to only ask the length |
| lpdwUrlLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On entry the buffer size in characters; on return it receives the actual/needed length |

## Values

**[dwFlags — ICU_* Values →](/gwapi/en/api/winhttpcreateurl/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a writable Unicode string buffer; the API writes text into it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `URL_COMPONENTS` | Struct holding a URL split into scheme/host/port/path parts. Set dwStructSize first |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WCHAR url[512]; DWORD len = 512;
WinHttpCreateUrl(&uc, 0, url, &len);
```
