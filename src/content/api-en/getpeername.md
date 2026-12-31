---
name: getpeername
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Ask with this when you want the IP and port of the other party connected to you. So a server can know who the client it accepted is.
why_use: >-
  Used to record "which IP connected" in a log, or to check the other party.
related: [getsockname, accept, connect]
pitfalls:
  - "namelen is in/out — you have to put sizeof(addr) in it before calling. If you don't, it fails."
  - "Called on a socket that isn't connected yet, it returns WSAENOTCONN. Don't use it on the listen socket, use it on the socket from accept."
keywords: [getpeername, client ip, peer address]
last_updated: "2026-12-30"
---

## Prototype

```c
int getpeername(
  SOCKET   s,
  sockaddr *name,
  int      *namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The connected socket |
| name | <span class="sal sal-out">[out]</span> | sockaddr* | Buffer that receives the other party's address. In practice you pass a `sockaddr_in` and cast it |
| namelen | <span class="sal sal-inout">[in, out]</span> | int* | On the way in, the buffer size; on the way out, the size actually filled in |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/en/api/getpeername/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Similar to a handle but not a handle — use closesocket to close it |
| `sockaddr` | Network address struct — IP + port grouped together |
| `int` | A 32-bit integer (can be negative) |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |
| **Struct** | A shape that groups related pieces of information together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` on failure. Check with `WSAGetLastError()`.

## Example

```c
struct sockaddr_in peer;
int len = sizeof(peer);
getpeername(s, (struct sockaddr*)&peer, &len);

char ip[INET_ADDRSTRLEN];
inet_ntop(AF_INET, &peer.sin_addr, ip, sizeof(ip));
printf("peer: %s:%d\n", ip, ntohs(peer.sin_port));
```
