---
name: WSACleanup
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Closes Winsock opened with WSAStartup. Call it near the end of the program.
why_use: >-
  Every WSAStartup call must be matched by one WSACleanup call. If you do not close it, sockets tend to be left behind and it becomes a resource leak.
related: [WSAStartup, closesocket]
pitfalls:
  - "Call WSACleanup only after closesocket on all your sockets. If you call it first, the remaining sockets get forcibly closed."
keywords: [close winsock, cleanup]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSACleanup(void);
```

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Success |
| `SOCKET_ERROR` | `-1` | Failure — check WSAGetLastError() |

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success. On failure, `SOCKET_ERROR` (-1), and check the reason with `WSAGetLastError()`.

## Example

```c
closesocket(s);   /* close the socket first */
WSACleanup();     /* then close Winsock */
```

