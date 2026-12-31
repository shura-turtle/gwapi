---
name: ntohl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Converts a 32-bit number received from the network back into the byte order your computer reads. You need this to display values such as an IP address on screen.
why_use: >-
  The byte order on the network differs from a Windows computer's byte order. To use the IP address in a `sockaddr_in` as a number, convert it with this first.
related: [htonl, ntohs, htons, getsockname, getpeername]
pitfalls:
  - "32-bit only. For 16-bit values such as a port use ntohs; using the wrong one corrupts the value."
  - "To show an IP as text you do not need to convert it to a number with this — inet_ntop converts it directly."
keywords: [ntohl, byte order, network to host, ip address, endian]
last_updated: "2026-12-30"
---

## Prototype

```c
u_long ntohl(
  u_long netlong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| netlong | <span class="sal sal-in">[in]</span> | u_long | A 32-bit value in network byte order. For example `sin_addr.s_addr` |



## Terms

| Term | Explanation |
|---|---|
| `u_long` | A 32-bit unsigned integer — used for IP addresses |

## Return value

The 32-bit value converted to host byte order. It cannot fail — it simply flips the bytes, so there is no need to check `WSAGetLastError()`.

## Example

```c
// assume addr is a sockaddr_in
u_long ip = ntohl(addr.sin_addr.s_addr);
printf("IP as number: %lu\n", ip);
```
