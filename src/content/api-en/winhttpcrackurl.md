---
name: WinHttpCrackUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Splits a URL string into scheme/host/port/path/query parts.
why_use: >-
  To extract host and path from a URL without parsing it yourself — before WinHttpConnect/OpenRequest.
related: [WinHttpCreateUrl, WinHttpConnect]
pitfalls:
  - "Set URL_COMPONENTS.dwStructSize to `sizeof(URL_COMPONENTS)`; for each part you want, give a buffer or set its length to -1."
  - "With no buffer and length 0, that part is not returned."
keywords: [winhttp, url ခွဲ, parse]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCrackUrl(
  LPCWSTR          pwszUrl,
  DWORD            dwUrlLength,
  DWORD            dwFlags,
  LPURL_COMPONENTS lpUrlComponents
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pwszUrl | <span class="sal sal-in">[in]</span> | LPCWSTR | URL string to split, e.g. `L"https://example.com/a?b=1"` |
| dwUrlLength | <span class="sal sal-in">[in]</span> | DWORD | Length of the URL in characters. 0 means null-terminated |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flags — `ICU_ESCAPE`, etc. See the Values page |
| lpUrlComponents | <span class="sal sal-in">[in]</span> | URL_COMPONENTS | Address of a URL_COMPONENTS struct that receives the parts — the API writes into it |

## Values

**[dwFlags — ICU_* Values →](/gwapi/en/api/winhttpcrackurl/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `URL_COMPONENTS` | Struct holding a URL split into scheme/host/port/path parts. Set dwStructSize first |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
URL_COMPONENTS uc = { sizeof(uc) };
uc.dwHostNameLength = (DWORD)-1;
uc.dwUrlPathLength = (DWORD)-1;
WinHttpCrackUrl(L"https://example.com/a", 0, 0, &uc);
```

## Malicious usage

**Attacker view** — **Technique — C2 URL parsing.** Often part of the chain that splits a config C2 URL into host/path for WinHttpConnect/OpenRequest.

**Defender view** — Binaries combining hardcoded URL strings with this API, in string analysis.

Defense — URL/domain reputation filtering.
