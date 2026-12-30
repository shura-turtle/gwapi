---
title: "WinHttpOpen Values"
api: "WinHttpOpen"
slug_ref: "winhttpopen"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwAccessType — WINHTTP_ACCESS_TYPE_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_ACCESS_TYPE_DEFAULT_PROXY` | `0x0 (0)` | Default proxy (legacy) |
| `WINHTTP_ACCESS_TYPE_NO_PROXY` | `0x1 (1)` | No proxy — direct |
| `WINHTTP_ACCESS_TYPE_NAMED_PROXY` | `0x3 (3)` | The specified proxy |
| `WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY` | `0x4 (4)` | Find a proxy automatically |

## dwFlags — WINHTTP_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_FLAG_ASYNC` | `0x10000000` | Async operation |
| `WINHTTP_FLAG_SECURE` | `0x00800000` | HTTPS (in WinHttpOpenRequest) |
| `WINHTTP_FLAG_ESCAPE_PERCENT` | `0x00000004` | Escape % |
| `WINHTTP_FLAG_NULL_CODEPAGE` | `0x00000008` | Don't use a codepage |
| `WINHTTP_FLAG_ESCAPE_DISABLE` | `0x00000040` | Don't escape |
| `WINHTTP_FLAG_ESCAPE_DISABLE_QUERY` | `0x00000080` | Don't escape in the query |
| `WINHTTP_FLAG_BYPASS_PROXY_CACHE` | `0x00000100` | Bypass the proxy cache |
| `WINHTTP_FLAG_REFRESH` | `0x00000100` | Fetch fresh |
| `WINHTTP_FLAG_SECURE_DEFAULTS` | `0x30000000` | Use secure defaults |
