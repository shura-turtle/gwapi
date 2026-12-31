---
title: "WinHttpOpenRequest Values"
api: "WinHttpOpenRequest"
slug_ref: "winhttpopenrequest"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — WINHTTP_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_FLAG_SECURE` | `0x00800000` | Use HTTPS (TLS) |
| `WINHTTP_FLAG_ESCAPE_PERCENT` | `0x00000004` | Escape % |
| `WINHTTP_FLAG_NULL_CODEPAGE` | `0x00000008` | Don't use a codepage |
| `WINHTTP_FLAG_ESCAPE_DISABLE` | `0x00000040` | Don't escape |
| `WINHTTP_FLAG_ESCAPE_DISABLE_QUERY` | `0x00000080` | Don't escape in the query |
| `WINHTTP_FLAG_BYPASS_PROXY_CACHE` | `0x00000100` | Bypass the proxy cache |
| `WINHTTP_FLAG_REFRESH` | `0x00000100` | Fetch fresh (same as BYPASS_PROXY_CACHE) |
| `WINHTTP_FLAG_AUTOMATIC_CHUNKING` | `0x00000200` | Automatic chunked transfer |
