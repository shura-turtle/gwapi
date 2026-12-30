---
title: "InternetOpenW values"
api: "InternetOpenW"
slug_ref: "internetopenw"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwAccessType — INTERNET_OPEN_TYPE_*

| Name | Hex | Meaning |
|---|---|---|
| `INTERNET_OPEN_TYPE_PRECONFIG` | `0x0 (0)` | Use settings from the registry (default) |
| `INTERNET_OPEN_TYPE_DIRECT` | `0x1 (1)` | Direct, without a proxy |
| `INTERNET_OPEN_TYPE_PROXY` | `0x3 (3)` | Use the specified proxy |
| `INTERNET_OPEN_TYPE_PRECONFIG_WITH_NO_AUTOPROXY` | `0x4 (4)` | Preconfig, but do not use auto-proxy |

## dwFlags — main INTERNET_FLAG_* values

| Name | Hex | Meaning |
|---|---|---|
| `INTERNET_FLAG_ASYNC` | `0x10000000` | Async operation |
| `INTERNET_FLAG_FROM_CACHE` | `0x01000000` | Take from cache only |
| `INTERNET_FLAG_OFFLINE` | `0x01000000` | Offline mode |
| `INTERNET_FLAG_MAKE_PERSISTENT` | `0x02000000` | Keep in cache permanently |
| `INTERNET_FLAG_NO_CACHE_WRITE` | `0x04000000` | Do not write to cache |
| `INTERNET_FLAG_DONT_CACHE` | `0x04000000` | Do not use cache |
| `INTERNET_FLAG_SECURE` | `0x00800000` | Use HTTPS/TLS |
| `INTERNET_FLAG_KEEP_CONNECTION` | `0x00400000` | Keep the connection open |
| `INTERNET_FLAG_NO_AUTO_REDIRECT` | `0x00200000` | Do not automatically follow redirects |
| `INTERNET_FLAG_READ_PREFETCH` | `0x00100000` | Read ahead |
| `INTERNET_FLAG_NO_COOKIES` | `0x00080000` | Do not use cookies |
| `INTERNET_FLAG_NO_AUTH` | `0x00040000` | Do not use authentication |
| `INTERNET_FLAG_CACHE_IF_NET_FAIL` | `0x00010000` | Use cache if the network fails |
| `INTERNET_FLAG_IGNORE_REDIRECT_TO_HTTP` | `0x00008000` | Ignore HTTPS-to-HTTP redirects |
| `INTERNET_FLAG_IGNORE_REDIRECT_TO_HTTPS` | `0x00004000` | Ignore HTTP-to-HTTPS redirects |
| `INTERNET_FLAG_IGNORE_CERT_DATE_INVALID` | `0x00002000` | Ignore an invalid certificate date |
| `INTERNET_FLAG_IGNORE_CERT_CN_INVALID` | `0x00001000` | Ignore an invalid certificate name |
| `INTERNET_FLAG_RESYNCHRONIZE` | `0x00000800` | Re-check the cache |
| `INTERNET_FLAG_HYPERLINK` | `0x00000400` | Came from a hyperlink |
| `INTERNET_FLAG_NO_UI` | `0x00000200` | Do not show dialogs |
| `INTERNET_FLAG_PRAGMA_NOCACHE` | `0x00000100` | Do not use proxy cache |
| `INTERNET_FLAG_CACHE_ASYNC` | `0x00000080` | Async cache |
| `INTERNET_FLAG_FORMS_SUBMIT` | `0x00000040` | Form submit |
| `INTERNET_FLAG_NEED_FILE` | `0x00000010` | Cache file needed |
| `INTERNET_FLAG_MUST_CACHE_REQUEST` | `0x00000010` | Must cache |
| `INTERNET_FLAG_RELOAD` | `0x80000000` | Fetch fresh without using cache |
