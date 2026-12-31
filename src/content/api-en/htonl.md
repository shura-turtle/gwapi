---
name: htonl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Converts a 32-bit number from your machine's byte order to network byte order (big-endian). It is the 32-bit form of htons.
why_use: >-
  Use it when you want to put an IPv4 address in as a number (for example INADDR_ANY), or send a 32-bit value in your own protocol.
related: [htons, inet_pton, bind]
pitfalls:
  - "You cannot pass an IP string (\"192.168.1.1\") directly to htonl — use inet_pton()."
  - "Do not use htonl for a port; that is 16-bit, so use htons."
keywords: [htonl, byte order, big endian, inaddr_any]
last_updated: "2026-12-30"
---

## Prototype

```c
u_long htonl(
  u_long hostlong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hostlong | <span class="sal sal-in">[in]</span> | u_long | The 32-bit value to convert, for example an IPv4 address number |



## Terms

| Term | Explanation |
|---|---|
| `u_long` | 32-bit unsigned integer — used for IP addresses |

## Return value

Returns the value in network byte order. There is no error — whatever you pass, it converts it.

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
addr.sin_addr.s_addr = htonl(INADDR_ANY);  /* listen on all interfaces */
```
