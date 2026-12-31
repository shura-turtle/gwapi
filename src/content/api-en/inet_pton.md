---
name: inet_pton
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Converts IP address text (for example "192.168.1.1") into the binary form sockets use. Works for both IPv4 and IPv6.
why_use: >-
  Use it to put IP text the user typed into sockaddr_in / sockaddr_in6. Prefer this over the old inet_addr() — it supports IPv6 and tells you clearly if the text is wrong.
related: [inet_ntop, getaddrinfo, connect]
pitfalls:
  - "There are three kinds of return — 1 = success, 0 = malformed IP text, -1 = error. Do not confuse 0 and -1."
  - "Only check WSAGetLastError() when it returns -1. A return of 0 simply means the text was malformed."
  - "The output buffer is not a text buffer — it must be the size of in_addr / in6_addr."
keywords: [convert ip, inet_pton, ipv6, address text]
last_updated: "2026-12-30"
---

## Prototype

```c
INT inet_pton(
  INT   Family,
  PCSTR pszAddrString,
  PVOID pAddrBuf
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | INT | `AF_INET` for IPv4, `AF_INET6` for IPv6 |
| pszAddrString | <span class="sal sal-in">[in]</span> | PCSTR | The IP text to convert, for example `"192.168.1.1"` |
| pAddrBuf | <span class="sal sal-out">[out]</span> | PVOID | Where the binary result goes — `in_addr` or `in6_addr` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### af — address family

| Name | Hex | Meaning |
|---|---|---|
| `AF_INET` | `0x2 (2)` | IPv4 ("192.168.0.1") |
| `AF_INET6` | `0x17 (23)` | IPv6 ("::1") |
| `INET_ADDRSTRLEN` | `0x16 (22)` | Maximum IPv4 text length |
| `INET6_ADDRSTRLEN` | `0x41 (65)` | Maximum IPv6 text length |

## Terms

| Term | Explanation |
|---|---|
| `INT` | 32-bit integer (can be negative) |
| `PVOID` | An address (pointer) that can point to any type |
| `int` | 32-bit integer (can be negative) |

## Return value

`1` = success. `0` = the text is not a valid IP form. `-1` = an error occurred; only then check `WSAGetLastError()` (for example `WSAEAFNOSUPPORT` for a bad family).

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
int r = inet_pton(AF_INET, "192.168.1.1", &addr.sin_addr);
if (r != 1) { printf("bad IP text\n"); return 1; }
```
