---
name: WinHttpDetectAutoProxyConfigUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Auto-detects the PAC script URL via WPAD (DHCP/DNS).
why_use: >-
  When you want to discover the proxy auto-config URL yourself. Normally GetProxyForUrl does this internally.
related: [WinHttpGetProxyForUrl]
pitfalls:
  - "Free the returned URL string with GlobalFree."
  - "The PAC URL can change when the network changes — do not cache it forever."
keywords: [winhttp, wpad, pac url]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpDetectAutoProxyConfigUrl(
  DWORD  dwAutoDetectFlags,
  LPWSTR *ppwszAutoConfigUrl
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwAutoDetectFlags | <span class="sal sal-in">[in]</span> | DWORD | How to detect — `WINHTTP_AUTO_DETECT_TYPE_DHCP` / `WINHTTP_AUTO_DETECT_TYPE_DNS_A`. See the Values page |
| ppwszAutoConfigUrl | <span class="sal sal-out">[out]</span> | LPWSTR* | Address of a pointer that receives the PAC URL string — the API allocates it |

## Values

**[dwAutoDetectFlags — WINHTTP_AUTO_DETECT_TYPE_* Values →](/gwapi/en/api/winhttpdetectautoproxyconfigurl/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a writable Unicode string buffer; the API writes text into it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
LPWSTR pac = NULL;
if (WinHttpDetectAutoProxyConfigUrl(
        WINHTTP_AUTO_DETECT_TYPE_DHCP |
        WINHTTP_AUTO_DETECT_TYPE_DNS_A, &pac)) {
    /* pac သုံး */ GlobalFree(pac);
}
```

## Malicious usage

**Attacker view** — **Technique — WPAD poisoning.** If an attacker serves a fake PAC URL via DHCP/DNS, all traffic can be routed through their proxy.

**Defender view** — Unknown PAC URLs and wpad DNS queries.

Defense — disable WPAD and pin the PAC URL via GPO.
