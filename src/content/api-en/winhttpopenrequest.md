---
name: WinHttpOpenRequest
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Creates an HTTP request from a connection handle — you give the method (GET/POST) and path. For HTTPS add `WINHTTP_FLAG_SECURE`.
why_use: >-
  Third step of the WinHTTP chain: Open → Connect → this → SendRequest → ReceiveResponse.
related: [WinHttpConnect, WinHttpSendRequest, WinHttpAddRequestHeaders]
pitfalls:
  - "Port 443 alone is not enough for HTTPS — you also need the `WINHTTP_FLAG_SECURE` flag for TLS."
  - "pwszObjectName is just the path (`L\"/index.html\"`); no host name — the host was already given to WinHttpConnect."
keywords: [winhttp, request ဆောက်, GET POST, https flag]
last_updated: "2026-12-31"
---

## Prototype

```c
HINTERNET WinHttpOpenRequest(
  HINTERNET hConnect,
  LPCWSTR   pwszVerb,
  LPCWSTR   pwszObjectName,
  LPCWSTR   pwszVersion,
  LPCWSTR   pwszReferrer,
  LPCWSTR   *ppwszAcceptTypes,
  DWORD     dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConnect | <span class="sal sal-in">[in]</span> | HINTERNET | Connection handle from WinHttpConnect |
| pwszVerb | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | HTTP method string, e.g. `L"GET"` / `L"POST"`. Optional — NULL means GET |
| pwszObjectName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Path on the server, e.g. `L"/api/data?x=1"`. Optional — NULL means the root `/` |
| pwszVersion | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | HTTP version string. Optional — NULL means HTTP/1.1 |
| pwszReferrer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | URL for the Referer header. Optional — `WINHTTP_NO_REFERER` (NULL) if none |
| ppwszAcceptTypes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR* | NULL-terminated list of accepted MIME types. Optional — normally `WINHTTP_DEFAULT_ACCEPT_TYPES` (NULL) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flags — `WINHTTP_FLAG_SECURE` for HTTPS. See the Values page |

## Values

**[dwFlags Values →](/gwapi/en/api/winhttpopenrequest/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

A request handle on success, `NULL` + `GetLastError()` on failure.

## Example

```c
HINTERNET req = WinHttpOpenRequest(conn, L"GET", L"/",
    NULL, WINHTTP_NO_REFERER,
    WINHTTP_DEFAULT_ACCEPT_TYPES, WINHTTP_FLAG_SECURE);
```

## Malicious usage

**Attacker view** — **Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001).** The method and path are set here — malware disguises its C2 path as a normal URL and often beacons with POST. With `WINHTTP_FLAG_SECURE` it is TLS, so content is not visible in transit.

**Defender view** — A process using WinHTTP to regularly request unknown hosts/paths; check Sysmon Event ID 3 and proxy logs.

Defense — force egress through a proxy and alert on unknown destinations.
