---
name: bind
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Binds a socket to your own IP address + port. The server side does this —
  announcing "I will listen on this port".
why_use: >-
  A server program cannot listen without binding first. The client side
  normally doesn't need bind.
related: [socket, listen, accept]
pitfalls:
  - "Don't forget to convert the port to network byte order with htons(). Without it, you'll listen on a different port."
  - "If the port is already in use, it fails with WSAEADDRINUSE (10048). Setting SO_REUSEADDR makes restarts faster."
keywords: [bind, bind port, server, sockaddr_in, htons]
last_updated: "2026-12-30"
---

## Prototype

```c
int bind(
  SOCKET         s,
  const sockaddr *name,
  int            namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | Socket from socket() |
| name | <span class="sal sal-in">[in]</span> | sockaddr* | Address containing IP + port. For IPv4, cast a `sockaddr_in` |
| namelen | <span class="sal sal-in">[in]</span> | int | Address struct size, `sizeof(sockaddr_in)` |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/en/api/bind/values/)**

## Terms

| Term | Meaning |
|---|---|
| `SOCKET` | The number identifying a network connection. Similar to a handle but not one — close it with closesocket |
| `sockaddr` | Network address struct — IP + port bundled together |
| `int` | 32-bit integer (can be negative) |
| **Struct** | A layout bundling related information. E.g. PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **Socket** | The number identifying a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` (-1) + `WSAGetLastError()` on failure.

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_addr.s_addr = INADDR_ANY;      /* listen on all IPs */
addr.sin_port = htons(8080);            /* port 8080 */
if (bind(s, (sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    printf("bind fail: %d\n", WSAGetLastError());
}
```
