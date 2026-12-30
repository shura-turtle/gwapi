---
name: closesocket
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Closes a socket. Unlike CloseHandle, which closes file handles — for
  sockets, only this one works.
why_use: >-
  Every socket must be closed when done. Otherwise you get a handle leak
  and the port may stay occupied.
related: [socket, WSACleanup, accept]
pitfalls:
  - "Do not write CloseHandle(s) — a socket is not a HANDLE."
  - "Closing an already-closed socket gives WSAENOTSOCK."
keywords: [closesocket, close socket]
last_updated: "2026-12-30"
---

## Prototype

```c
int closesocket(
  SOCKET s
);
```

## Values

All values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Success |
| `SOCKET_ERROR` | `-1` | Failure — check WSAGetLastError() |

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Similar to a handle but not one — close it with closesocket |
| `int` | 32-bit integer (can be negative) |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` + `WSAGetLastError()` on failure.

## Example

```c
closesocket(c);   /* close the client socket */
closesocket(s);   /* close the listen socket */
WSACleanup();
```
