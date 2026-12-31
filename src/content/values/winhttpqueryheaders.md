---
title: "WinHttpQueryHeaders တန်ဖိုးများ"
api: "WinHttpQueryHeaders"
slug_ref: "winhttpqueryheaders"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwInfoLevel — WINHTTP_QUERY_* (header အမျိုးအစား)

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_QUERY_MIME_VERSION` | `0x0 (0)` | Mime-Version header |
| `WINHTTP_QUERY_CONTENT_TYPE` | `0x1 (1)` | Content-Type header |
| `WINHTTP_QUERY_CONTENT_TRANSFER_ENCODING` | `0x2 (2)` | Content-Transfer-Encoding header |
| `WINHTTP_QUERY_CONTENT_ID` | `0x3 (3)` | Content-Id header |
| `WINHTTP_QUERY_CONTENT_DESCRIPTION` | `0x4 (4)` | Content-Description header |
| `WINHTTP_QUERY_CONTENT_LENGTH` | `0x5 (5)` | Content-Length header |
| `WINHTTP_QUERY_CONTENT_LANGUAGE` | `0x6 (6)` | Content-Language header |
| `WINHTTP_QUERY_ALLOW` | `0x7 (7)` | Allow header |
| `WINHTTP_QUERY_PUBLIC` | `0x8 (8)` | Public header |
| `WINHTTP_QUERY_DATE` | `0x9 (9)` | Date header |
| `WINHTTP_QUERY_EXPIRES` | `0xA (10)` | Expires header |
| `WINHTTP_QUERY_LAST_MODIFIED` | `0xB (11)` | Last-Modified header |
| `WINHTTP_QUERY_MESSAGE_ID` | `0xC (12)` | Message-Id header |
| `WINHTTP_QUERY_URI` | `0xD (13)` | Uri header |
| `WINHTTP_QUERY_DERIVED_FROM` | `0xE (14)` | Derived-From header |
| `WINHTTP_QUERY_COST` | `0xF (15)` | Cost header |
| `WINHTTP_QUERY_LINK` | `0x10 (16)` | Link header |
| `WINHTTP_QUERY_PRAGMA` | `0x11 (17)` | Pragma header |
| `WINHTTP_QUERY_VERSION` | `0x12 (18)` | Version header |
| `WINHTTP_QUERY_STATUS_CODE` | `0x13 (19)` | Status-Code header |
| `WINHTTP_QUERY_STATUS_TEXT` | `0x14 (20)` | Status-Text header |
| `WINHTTP_QUERY_RAW_HEADERS` | `0x15 (21)` | Raw-Headers header |
| `WINHTTP_QUERY_RAW_HEADERS_CRLF` | `0x16 (22)` | Raw-Headers-Crlf header |
| `WINHTTP_QUERY_CONNECTION` | `0x17 (23)` | Connection header |
| `WINHTTP_QUERY_ACCEPT` | `0x18 (24)` | Accept header |
| `WINHTTP_QUERY_ACCEPT_CHARSET` | `0x19 (25)` | Accept-Charset header |
| `WINHTTP_QUERY_ACCEPT_ENCODING` | `0x1A (26)` | Accept-Encoding header |
| `WINHTTP_QUERY_ACCEPT_LANGUAGE` | `0x1B (27)` | Accept-Language header |
| `WINHTTP_QUERY_AUTHORIZATION` | `0x1C (28)` | Authorization header |
| `WINHTTP_QUERY_CONTENT_ENCODING` | `0x1D (29)` | Content-Encoding header |
| `WINHTTP_QUERY_FORWARDED` | `0x1E (30)` | Forwarded header |
| `WINHTTP_QUERY_FROM` | `0x1F (31)` | From header |
| `WINHTTP_QUERY_IF_MODIFIED_SINCE` | `0x20 (32)` | If-Modified-Since header |
| `WINHTTP_QUERY_LOCATION` | `0x21 (33)` | Location header |
| `WINHTTP_QUERY_ORIG_URI` | `0x22 (34)` | Orig-Uri header |
| `WINHTTP_QUERY_REFERER` | `0x23 (35)` | Referer header |
| `WINHTTP_QUERY_RETRY_AFTER` | `0x24 (36)` | Retry-After header |
| `WINHTTP_QUERY_SERVER` | `0x25 (37)` | Server header |
| `WINHTTP_QUERY_TITLE` | `0x26 (38)` | Title header |
| `WINHTTP_QUERY_USER_AGENT` | `0x27 (39)` | User-Agent header |
| `WINHTTP_QUERY_WWW_AUTHENTICATE` | `0x28 (40)` | Www-Authenticate header |
| `WINHTTP_QUERY_PROXY_AUTHENTICATE` | `0x29 (41)` | Proxy-Authenticate header |
| `WINHTTP_QUERY_ACCEPT_RANGES` | `0x2A (42)` | Accept-Ranges header |
| `WINHTTP_QUERY_SET_COOKIE` | `0x2B (43)` | Set-Cookie header |
| `WINHTTP_QUERY_COOKIE` | `0x2C (44)` | Cookie header |
| `WINHTTP_QUERY_REQUEST_METHOD` | `0x2D (45)` | Request-Method header |
| `WINHTTP_QUERY_REFRESH` | `0x2E (46)` | Refresh header |
| `WINHTTP_QUERY_CONTENT_DISPOSITION` | `0x2F (47)` | Content-Disposition header |
| `WINHTTP_QUERY_AGE` | `0x30 (48)` | Age header |
| `WINHTTP_QUERY_CACHE_CONTROL` | `0x31 (49)` | Cache-Control header |
| `WINHTTP_QUERY_CONTENT_BASE` | `0x32 (50)` | Content-Base header |
| `WINHTTP_QUERY_CONTENT_LOCATION` | `0x33 (51)` | Content-Location header |
| `WINHTTP_QUERY_CONTENT_MD5` | `0x34 (52)` | Content-Md5 header |
| `WINHTTP_QUERY_CONTENT_RANGE` | `0x35 (53)` | Content-Range header |
| `WINHTTP_QUERY_ETAG` | `0x36 (54)` | Etag header |
| `WINHTTP_QUERY_HOST` | `0x37 (55)` | Host header |
| `WINHTTP_QUERY_IF_MATCH` | `0x38 (56)` | If-Match header |
| `WINHTTP_QUERY_IF_NONE_MATCH` | `0x39 (57)` | If-None-Match header |
| `WINHTTP_QUERY_IF_RANGE` | `0x3A (58)` | If-Range header |
| `WINHTTP_QUERY_IF_UNMODIFIED_SINCE` | `0x3B (59)` | If-Unmodified-Since header |
| `WINHTTP_QUERY_MAX_FORWARDS` | `0x3C (60)` | Max-Forwards header |
| `WINHTTP_QUERY_PROXY_AUTHORIZATION` | `0x3D (61)` | Proxy-Authorization header |
| `WINHTTP_QUERY_RANGE` | `0x3E (62)` | Range header |
| `WINHTTP_QUERY_TRANSFER_ENCODING` | `0x3F (63)` | Transfer-Encoding header |
| `WINHTTP_QUERY_UPGRADE` | `0x40 (64)` | Upgrade header |
| `WINHTTP_QUERY_VARY` | `0x41 (65)` | Vary header |
| `WINHTTP_QUERY_VIA` | `0x42 (66)` | Via header |
| `WINHTTP_QUERY_WARNING` | `0x43 (67)` | Warning header |
| `WINHTTP_QUERY_EXPECT` | `0x44 (68)` | Expect header |
| `WINHTTP_QUERY_PROXY_CONNECTION` | `0x45 (69)` | Proxy-Connection header |
| `WINHTTP_QUERY_UNLESS_MODIFIED_SINCE` | `0x46 (70)` | Unless-Modified-Since header |
| `WINHTTP_QUERY_PROXY_SUPPORT` | `0x4B (75)` | Proxy-Support header |
| `WINHTTP_QUERY_AUTHENTICATION_INFO` | `0x4C (76)` | Authentication-Info header |
| `WINHTTP_QUERY_PASSPORT_URLS` | `0x4D (77)` | Passport-Urls header |
| `WINHTTP_QUERY_PASSPORT_CONFIG` | `0x4E (78)` | Passport-Config header |
| `WINHTTP_QUERY_CUSTOM` | `0xFFFF (65535)` | Custom header |

## Modifier flag များ (ပေါင်းထည့်သုံး)

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_QUERY_FLAG_REQUEST_HEADERS` | `0x80000000` | Response မဟုတ် request header ဖတ် |
| `WINHTTP_QUERY_FLAG_SYSTEMTIME` | `0x40000000` | ရက်စွဲ header ကို SYSTEMTIME အနေနဲ့ ပြန် |
| `WINHTTP_QUERY_FLAG_NUMBER` | `0x20000000` | ကိန်း header ကို DWORD အနေနဲ့ ပြန် |
| `WINHTTP_QUERY_FLAG_NUMBER64` | `0x08000000` | ကိန်း header ကို 64-bit အနေနဲ့ ပြန် |
