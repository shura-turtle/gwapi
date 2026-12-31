---
name: ntohs
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Converts a 16-bit number from network byte order (big-endian) back to your machine's order. It is the reverse of htons.
why_use: >-
  To read, display, or compare the port of the client on the other side obtained from accept(), pass it through ntohs() first.
related: [htons, htonl, accept]
pitfalls:
  - "If you display a port without converting it, the number will usually be wrong — run it through ntohs() before displaying."
  - "For a 32-bit value it is not ntohs — use ntohl."
keywords: [ntohs, read port, byte order]
last_updated: "2026-12-30"
---

## Prototype

```c
u_short ntohs(
  u_short netshort
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| netshort | <span class="sal sal-in">[in]</span> | u_short | A 16-bit value in network order, normally a port number |



## Terms

| Term | Explanation |
|---|---|
| `u_short` | A 16-bit unsigned integer — used for port numbers |

## Return value

Returns the value in your machine's byte order. There is no error case — whatever you pass in gets converted.

## Example

```c
/* peer is the sockaddr_in obtained from accept() */
printf("client port: %u\n", ntohs(peer.sin_port));
```
