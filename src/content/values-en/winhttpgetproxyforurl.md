---
title: "WinHttpGetProxyForUrl Values"
api: "WinHttpGetProxyForUrl"
slug_ref: "winhttpgetproxyforurl"
---

All the values used on this page are collected here — no need to look elsewhere.

## WINHTTP_AUTOPROXY_OPTIONS.dwFlags — WINHTTP_AUTOPROXY_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTOPROXY_AUTO_DETECT` | `0x00000001` | Auto-detect via WPAD |
| `WINHTTP_AUTOPROXY_CONFIG_URL` | `0x00000002` | Use the given PAC URL |
| `WINHTTP_AUTOPROXY_HOST_KEEPCASE` | `0x00000004` | Keep host name case |
| `WINHTTP_AUTOPROXY_HOST_LOWERCASE` | `0x00000008` | Lowercase the host name |
| `WINHTTP_AUTOPROXY_ALLOW_AUTOCONFIG` | `0x00000100` | Allow auto-config |
| `WINHTTP_AUTOPROXY_ALLOW_STATIC` | `0x00000200` | Allow static proxy |
| `WINHTTP_AUTOPROXY_RUN_INPROCESS` | `0x00010000` | Run PAC in-process |
| `WINHTTP_AUTOPROXY_RUN_OUTPROCESS_ONLY` | `0x00020000` | Run PAC out-of-process only |
| `WINHTTP_AUTOPROXY_NO_DIRECTACCESS` | `0x00040000` | No direct access |
| `WINHTTP_AUTOPROXY_NO_CACHE_CLIENT` | `0x00080000` | No client cache |
| `WINHTTP_AUTOPROXY_NO_CACHE_SVC` | `0x00100000` | No service cache |
| `WINHTTP_AUTOPROXY_SORT_RESULTS` | `0x00400000` | Sort results |

## dwAutoDetectFlags — WINHTTP_AUTO_DETECT_TYPE_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTO_DETECT_TYPE_DHCP` | `0x00000001` | Find PAC URL via DHCP |
| `WINHTTP_AUTO_DETECT_TYPE_DNS_A` | `0x00000002` | Find PAC URL via DNS (wpad) |
