---
title: "freeaddrinfo values"
api: "freeaddrinfo"
slug_ref: "freeaddrinfo"
---

All the values used on this page are collected here — no need to look elsewhere.

## hints.ai_flags — all AI_* flags

| Name | Hex | Meaning |
|---|---|---|
| `AI_PASSIVE` | `0x00000001` | Address for binding (server) |
| `AI_CANONNAME` | `0x00000002` | Return the canonical name |
| `AI_NUMERICHOST` | `0x00000004` | Host must be a numeric IP only (do not look up DNS) |
| `AI_NUMERICSERV` | `0x00000008` | Service must be a port number only |
| `AI_ALL` | `0x00000100` | Return all IPv4 + IPv6 results |
| `AI_ADDRCONFIG` | `0x00000400` | Return only families present on this machine |
| `AI_V4MAPPED` | `0x00000800` | Convert IPv4 to IPv6 form |
| `AI_NON_AUTHORITATIVE` | `0x00004000` | Non-authoritative results are acceptable |
| `AI_SECURE` | `0x00008000` | Look up only by secure means |
| `AI_RETURN_PREFERRED_NAMES` | `0x00010000` | Return the preferred name |
| `AI_FQDN` | `0x00020000` | Return the FQDN |
| `AI_FILESERVER` | `0x00040000` | For a file server |
| `AI_DISABLE_IDN_ENCODING` | `0x00080000` | Disable IDN encoding |

## hints.ai_family / ai_socktype / ai_protocol

| Name | Hex | Meaning |
|---|---|---|
| `AF_UNSPEC` | `0x0 (0)` | Family not specified |
| `AF_INET` | `0x2 (2)` | IPv4 |
| `AF_INET6` | `0x17 (23)` | IPv6 |
| `SOCK_STREAM` | `0x1 (1)` | TCP |
| `SOCK_DGRAM` | `0x2 (2)` | UDP |
| `IPPROTO_TCP` | `0x6 (6)` | TCP |
| `IPPROTO_UDP` | `0x11 (17)` | UDP |

## Return error codes — EAI_*

| Name | Hex | Meaning |
|---|---|---|
| `EAI_AGAIN` | `11002` | Temporary failure — try again |
| `EAI_BADFLAGS` | `10022` | Invalid flag |
| `EAI_FAIL` | `11003` | No way to recover |
| `EAI_FAMILY` | `10047` | Family not supported |
| `EAI_MEMORY` | `10055` | Not enough memory |
| `EAI_NONAME` | `11001` | Name not found |
| `EAI_SERVICE` | `10109` | Service not available |
| `EAI_SOCKTYPE` | `10044` | Socket type not supported |
