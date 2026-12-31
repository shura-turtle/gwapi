---
name: htons
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Converts a 16-bit number from your machine's byte order to network byte order (big-endian). Mainly used for port numbers.
why_use: >-
  Every time you put a port into sockaddr_in, wrap it in htons(). Machines can differ in byte order, so the network defines one standard.
related: [htonl, ntohs, bind, connect]
pitfalls:
  - "htons is only for ports — not for IP addresses; use htonl / inet_pton for those."
  - "Calling it twice gives back the original value — call it only once."
keywords: [htons, port, byte order, big endian]
last_updated: "2026-12-30"
---

## Prototype

```c
u_short htons(
  u_short hostshort
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hostshort | <span class="sal sal-in">[in]</span> | u_short | The 16-bit value to convert, normally a port number |



## Terms

| Term | Explanation |
|---|---|
| `u_short` | 16-bit unsigned integer — used for port numbers |

## Return value

Returns the value in network byte order. There is no error — whatever you pass, it converts it.

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);   /* convert the port to network order */
```
