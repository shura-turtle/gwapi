---
name: listen
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Puts a bound socket into the state of "accepting incoming connections". Opening the server's door.
why_use: >-
  Without listen, clients cannot connect. After listen, accept each one with accept.
related: [bind, accept]
pitfalls:
  - "listen does not accept a connection yet — it only queues them. Accepting is accept."
keywords: [listen, server, backlog]
last_updated: "2026-12-30"
---

## Prototype

```c
int listen(
  SOCKET s,
  int    backlog
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | A socket that has been bound |
| backlog | <span class="sal sal-in">[in]</span> | int | Number of connections that can wait in the queue before being accepted. Normally `SOMAXCONN` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### backlog values

| Name | Hex | Meaning |
|---|---|---|
| `SOMAXCONN` | `0x7FFFFFFF` | Maximum waiting connections (set by the system) |
| `SOMAXCONN_HINT(n)` | `-(n)` | Suggest a backlog of n (must pass a negative number) |

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | Number of a network connection. Similar to a handle but not a handle — close it with closesocket |
| `int` | 32-bit integer (can be negative) |
| **Socket** | Number of a network connection. Not a handle; close it with closesocket |

## Return value

On success `0`; on failure `SOCKET_ERROR` + `WSAGetLastError()`.

## Example

```c
if (listen(s, SOMAXCONN) == SOCKET_ERROR) {
    printf("listen fail: %d\n", WSAGetLastError());
}
/* now accept() can be called */
```

