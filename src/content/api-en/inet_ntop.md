---
name: inet_ntop
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Converts a binary IP address back into human-readable text (for example "192.168.1.1"). It is the reverse of inet_pton.
why_use: >-
  Use it to log or display the IP of the peer client obtained from accept(). Works for both IPv4 and IPv6.
related: [inet_pton, accept, getaddrinfo]
pitfalls:
  - "Give a large enough buffer — INET_ADDRSTRLEN for IPv4, INET6_ADDRSTRLEN for IPv6. Too small and it returns NULL."
  - "The returned pointer points to your own buffer — no need to free() it."
keywords: [ip text, inet_ntop, ipv6, log]
last_updated: "2026-12-30"
---

## Prototype

```c
PCSTR inet_ntop(
  INT    Family,
  PCVOID pAddr,
  PSTR   pStringBuf,
  size_t StringBufSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | INT | `AF_INET` for IPv4, `AF_INET6` for IPv6 |
| pAddr | <span class="sal sal-in">[in]</span> | PCVOID | The binary address to convert — `in_addr` or `in6_addr` |
| pStringBuf | <span class="sal sal-out">[out]</span> | PSTR | Buffer the text is written into |
| StringBufSize | <span class="sal sal-in">[in]</span> | size_t | Buffer size (bytes) |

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
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |
| **Buffer** | A region of memory for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated or overflows |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success it returns a pointer to `pStringBuf` itself. On failure it returns `NULL` and you check `WSAGetLastError()`.

## Example

```c
char text[INET_ADDRSTRLEN];
if (inet_ntop(AF_INET, &peer.sin_addr, text, sizeof(text))) {
    printf("client: %s\n", text);
} else {
    printf("fail: %d\n", WSAGetLastError());
}
```
