---
title: "WinHttpQueryOption Values"
api: "WinHttpQueryOption"
slug_ref: "winhttpqueryoption"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwOption — WINHTTP_OPTION_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_OPTION_CALLBACK` | `0x1 (1)` | callback |
| `WINHTTP_OPTION_RESOLVE_TIMEOUT` | `0x2 (2)` | resolve timeout |
| `WINHTTP_OPTION_CONNECT_TIMEOUT` | `0x3 (3)` | connect timeout |
| `WINHTTP_OPTION_CONNECT_RETRIES` | `0x4 (4)` | connect retries |
| `WINHTTP_OPTION_SEND_TIMEOUT` | `0x5 (5)` | send timeout |
| `WINHTTP_OPTION_RECEIVE_TIMEOUT` | `0x6 (6)` | receive timeout |
| `WINHTTP_OPTION_RECEIVE_RESPONSE_TIMEOUT` | `0x7 (7)` | receive response timeout |
| `WINHTTP_OPTION_HANDLE_TYPE` | `0x9 (9)` | handle type |
| `WINHTTP_OPTION_READ_BUFFER_SIZE` | `0xC (12)` | read buffer size |
| `WINHTTP_OPTION_WRITE_BUFFER_SIZE` | `0xD (13)` | write buffer size |
| `WINHTTP_OPTION_PARENT_HANDLE` | `0x15 (21)` | parent handle |
| `WINHTTP_OPTION_EXTENDED_ERROR` | `0x18 (24)` | extended error |
| `WINHTTP_OPTION_SECURITY_FLAGS` | `0x1F (31)` | security flags |
| `WINHTTP_OPTION_SECURITY_CERTIFICATE_STRUCT` | `0x20 (32)` | security certificate struct |
| `WINHTTP_OPTION_URL` | `0x22 (34)` | url |
| `WINHTTP_OPTION_SECURITY_KEY_BITNESS` | `0x24 (36)` | security key bitness |
| `WINHTTP_OPTION_PROXY` | `0x26 (38)` | proxy |
| `WINHTTP_OPTION_PROXY_RESULT_ENTRY` | `0x27 (39)` | proxy result entry |
| `WINHTTP_OPTION_USER_AGENT` | `0x29 (41)` | user agent |
| `WINHTTP_OPTION_CONTEXT_VALUE` | `0x2D (45)` | context value |
| `WINHTTP_OPTION_CLIENT_CERT_CONTEXT` | `0x2F (47)` | client cert context |
| `WINHTTP_OPTION_REQUEST_PRIORITY` | `0x3A (58)` | request priority |
| `WINHTTP_OPTION_HTTP_VERSION` | `0x3B (59)` | http version |
| `WINHTTP_OPTION_DISABLE_FEATURE` | `0x3F (63)` | disable feature |
| `WINHTTP_OPTION_CODEPAGE` | `0x44 (68)` | codepage |
| `WINHTTP_OPTION_MAX_CONNS_PER_SERVER` | `0x49 (73)` | max conns per server |
| `WINHTTP_OPTION_MAX_CONNS_PER_1_0_SERVER` | `0x4A (74)` | max conns per 1 0 server |
| `WINHTTP_OPTION_AUTOLOGON_POLICY` | `0x4D (77)` | autologon policy |
| `WINHTTP_OPTION_SERVER_CERT_CONTEXT` | `0x4E (78)` | server cert context |
| `WINHTTP_OPTION_ENABLE_FEATURE` | `0x4F (79)` | enable feature |
| `WINHTTP_OPTION_WORKER_THREAD_COUNT` | `0x50 (80)` | worker thread count |
| `WINHTTP_OPTION_SECURE_PROTOCOLS` | `0x54 (84)` | secure protocols |
| `WINHTTP_OPTION_ENABLETRACING` | `0x55 (85)` | enabletracing |
| `WINHTTP_OPTION_REDIRECT_POLICY` | `0x58 (88)` | redirect policy |
| `WINHTTP_OPTION_MAX_HTTP_AUTOMATIC_REDIRECTS` | `0x59 (89)` | max http automatic redirects |
| `WINHTTP_OPTION_MAX_HTTP_STATUS_CONTINUE` | `0x5A (90)` | max http status continue |
| `WINHTTP_OPTION_MAX_RESPONSE_HEADER_SIZE` | `0x5B (91)` | max response header size |
| `WINHTTP_OPTION_MAX_RESPONSE_DRAIN_SIZE` | `0x5C (92)` | max response drain size |
| `WINHTTP_OPTION_CONNECTION_INFO` | `0x5D (93)` | connection info |
| `WINHTTP_OPTION_CLIENT_CERT_ISSUER_LIST` | `0x5E (94)` | client cert issuer list |
| `WINHTTP_OPTION_SPN` | `0x60 (96)` | spn |
| `WINHTTP_OPTION_GLOBAL_PROXY_CREDS` | `0x61 (97)` | global proxy creds |
| `WINHTTP_OPTION_GLOBAL_SERVER_CREDS` | `0x62 (98)` | global server creds |
| `WINHTTP_OPTION_UNLOAD_NOTIFY_EVENT` | `0x63 (99)` | unload notify event |
| `WINHTTP_OPTION_REJECT_USERPWD_IN_URL` | `0x64 (100)` | reject userpwd in url |
| `WINHTTP_OPTION_USE_GLOBAL_SERVER_CREDENTIALS` | `0x65 (101)` | use global server credentials |
| `WINHTTP_OPTION_UPGRADE_TO_WEB_SOCKET` | `0x72 (114)` | upgrade to web socket |
| `WINHTTP_OPTION_DECOMPRESSION` | `0x76 (118)` | decompression |
| `WINHTTP_OPTION_ENABLE_HTTP_PROTOCOL` | `0x85 (133)` | enable http protocol |
| `WINHTTP_OPTION_HTTP_PROTOCOL_USED` | `0x86 (134)` | http protocol used |
| `WINHTTP_OPTION_USERNAME` | `0x1000 (4096)` | username |
| `WINHTTP_OPTION_PASSWORD` | `0x1001 (4097)` | password |
| `WINHTTP_OPTION_PROXY_USERNAME` | `0x1002 (4098)` | proxy username |
| `WINHTTP_OPTION_PROXY_PASSWORD` | `0x1003 (4099)` | proxy password |

## WINHTTP_OPTION_SECURE_PROTOCOLS ရဲ့ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_FLAG_SECURE_PROTOCOL_SSL2` | `0x00000008` | SSL 2.0 (should stay off) |
| `WINHTTP_FLAG_SECURE_PROTOCOL_SSL3` | `0x00000020` | SSL 3.0 (should stay off) |
| `WINHTTP_FLAG_SECURE_PROTOCOL_TLS1` | `0x00000080` | TLS 1.0 |
| `WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_1` | `0x00000200` | TLS 1.1 |
| `WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_2` | `0x00000800` | TLS 1.2 |
| `WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_3` | `0x00002000` | TLS 1.3 |

## WINHTTP_OPTION_SECURITY_FLAGS ရဲ့ တန်ဖိုးများ (သတိ — cert စစ်ဆေးမှု ကျော်တာ)

| Name | Hex | Meaning |
|---|---|---|
| `SECURITY_FLAG_IGNORE_UNKNOWN_CA` | `0x00000100` | Ignore unknown CA |
| `SECURITY_FLAG_IGNORE_CERT_WRONG_USAGE` | `0x00000200` | Ignore wrong cert usage |
| `SECURITY_FLAG_IGNORE_CERT_CN_INVALID` | `0x00001000` | Ignore cert name mismatch |
| `SECURITY_FLAG_IGNORE_CERT_DATE_INVALID` | `0x00002000` | Ignore expired cert date |

## WINHTTP_OPTION_DISABLE_FEATURE / ENABLE_FEATURE ရဲ့ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_DISABLE_COOKIES` | `0x00000001` | Disable cookies |
| `WINHTTP_DISABLE_REDIRECTS` | `0x00000002` | Disable redirects |
| `WINHTTP_DISABLE_AUTHENTICATION` | `0x00000004` | Disable authentication |
| `WINHTTP_DISABLE_KEEP_ALIVE` | `0x00000008` | Disable keep-alive |
| `WINHTTP_ENABLE_SSL_REVOCATION` | `0x00000001` | Enable SSL revocation check (ENABLE_FEATURE) |

## WINHTTP_OPTION_REDIRECT_POLICY ရဲ့ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_OPTION_REDIRECT_POLICY_NEVER` | `0x0 (0)` | Never follow redirects |
| `WINHTTP_OPTION_REDIRECT_POLICY_DISALLOW_HTTPS_TO_HTTP` | `0x1 (1)` | Disallow HTTPS→HTTP redirects (default) |
| `WINHTTP_OPTION_REDIRECT_POLICY_ALWAYS` | `0x2 (2)` | Always follow redirects |

## WINHTTP_OPTION_AUTOLOGON_POLICY ရဲ့ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTOLOGON_SECURITY_LEVEL_MEDIUM` | `0x0 (0)` | Default credentials on intranet only (default) |
| `WINHTTP_AUTOLOGON_SECURITY_LEVEL_LOW` | `0x1 (1)` | Default credentials everywhere |
| `WINHTTP_AUTOLOGON_SECURITY_LEVEL_HIGH` | `0x2 (2)` | Never use default credentials |

## WINHTTP_OPTION_DECOMPRESSION ရဲ့ တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_DECOMPRESSION_FLAG_GZIP` | `0x00000001` | Decompress gzip |
| `WINHTTP_DECOMPRESSION_FLAG_DEFLATE` | `0x00000002` | Decompress deflate |
