---
name: SOCKADDR_IN
header: ws2def.h (winsock2.h)
summary: >-
  Struct for passing an IPv4 address + port to socket APIs.
related: [bind, connect, accept, htons, inet_pton]
last_updated: "2026-12-31"
---

bind/connect take SOCKADDR*, so cast a SOCKADDR_IN. Port/IP must be in network byte order (htons/inet_pton).

## Definition

```c
typedef struct sockaddr_in {
  ADDRESS_FAMILY sin_family;  // AF_INET
  USHORT         sin_port;    // network byte order
  IN_ADDR        sin_addr;    // IPv4 address
  CHAR           sin_zero[8]; // padding, must be 0
} SOCKADDR_IN;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `sin_family` | ADDRESS_FAMILY | `AF_INET` (IPv4) |
| `sin_port` | USHORT | Port — convert with `htons(port)` to network order |
| `sin_addr` | IN_ADDR | IPv4 address — inet_pton or INADDR_ANY (0.0.0.0) |
| `sin_zero` | CHAR[8] | Padding — must be zero |

## Pitfalls

- Forgetting htons swaps the port (80 becomes 20480) — the most common socket bug.
- Zero the struct first (for sin_zero).
- For IPv6 use SOCKADDR_IN6.
