---
title: "connect values"
api: "connect"
slug_ref: "connect"
---

All the values used on this page are collected here — no need to look elsewhere.

## Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_SOCKET` | `(SOCKET)~0` | Value returned when a socket operation fails |
| `SOCKET_ERROR` | `-1 (0xFFFFFFFF)` | Value returned when a socket API fails — check with WSAGetLastError() |
| `AF_INET` | `0x2 (2)` | IPv4 address (sockaddr_in) |
| `AF_INET6` | `0x17 (23)` | IPv6 address (sockaddr_in6) |
| `INADDR_ANY` | `0x00000000` | Listen on all IP addresses (0.0.0.0) |
| `INADDR_LOOPBACK` | `0x7F000001` | Connect back to your own machine (127.0.0.1) |
| `INADDR_BROADCAST` | `0xFFFFFFFF` | Broadcast address (255.255.255.255) |
| `INADDR_NONE` | `0xFFFFFFFF` | Invalid address (return value) |

The port number must be converted to network byte order with `htons()`.
