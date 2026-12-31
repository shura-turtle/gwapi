---
name: accept
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Accepts an incoming client connection. On success it returns a new socket
  dedicated to talking to that client.
why_use: >-
  The server handles each client on its own new socket, while the original
  listen socket stays free to wait for the next client.
related: [listen, recv, send, closesocket]
pitfalls:
  - "Don't forget to close the socket accept returns. Don't confuse it with the listen socket — they are separate."
  - "It blocks by default — it waits here until a client connects."
keywords: [accept, accept client, server]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET accept(
  SOCKET   s,
  sockaddr *addr,
  int      *addrlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket that is listening |
| addr | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | sockaddr* | Where the client's IP/port is written back. `NULL` if not needed |
| addrlen | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | int* | Size of addr. If addr is NULL, this is NULL too |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/en/api/accept/values/)**

## Terms

| Term | Meaning |
|---|---|
| `SOCKET` | The number identifying a network connection. Similar to a handle but not one — close it with closesocket |
| `sockaddr` | Network address struct — IP + port bundled together |
| `int` | 32-bit integer (can be negative) |
| **Socket** | The number identifying a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

On success, a new socket for the client. On failure, `INVALID_SOCKET` + `WSAGetLastError()`.

## Example

```c
sockaddr_in client = {};
int len = sizeof(client);
SOCKET c = accept(s, (sockaddr*)&client, &len);
if (c == INVALID_SOCKET) {
    printf("accept fail: %d\n", WSAGetLastError());
}
/* recv/send on c, then closesocket(c) */
```
