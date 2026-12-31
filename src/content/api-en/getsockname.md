---
name: getsockname
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Asks back for your own socket's IP and port. getpeername is the other party; this is your side.
why_use: >-
  If you bind with port `0`, Windows picks some free port for you — ask with this if you want to know which port you got. After connecting, you can also learn which local address you went out from.
related: [getpeername, bind, connect]
pitfalls:
  - "namelen is in/out — you have to put sizeof(addr) in it before calling."
  - "If you haven't bound yet, the address just comes back as 0.0.0.0:0 — it means nothing."
keywords: [getsockname, local address, own port]
last_updated: "2026-12-30"
---

## Prototype

```c
int getsockname(
  SOCKET   s,
  sockaddr *name,
  int      *namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket to ask about |
| name | <span class="sal sal-out">[out]</span> | sockaddr* | Buffer that receives your own address. In practice you pass a `sockaddr_in` and cast it |
| namelen | <span class="sal sal-inout">[in, out]</span> | int* | On the way in, the buffer size; on the way out, the size actually filled in |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/en/api/getsockname/values/)**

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
struct sockaddr_in me;
int len = sizeof(me);
getsockname(s, (struct sockaddr*)&me, &len);

char ip[INET_ADDRSTRLEN];
inet_ntop(AF_INET, &me.sin_addr, ip, sizeof(ip));
printf("me: %s:%d\n", ip, ntohs(me.sin_port));
```
