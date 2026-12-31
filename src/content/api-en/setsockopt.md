---
name: setsockopt
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Adjusts a socket's behavior. Options such as address reuse and disabling Nagle are set through this.
why_use: >-
  Used to enable `SO_REUSEADDR` so restarting a server does not hit "address already in use", and to disable the Nagle algorithm with `TCP_NODELAY` when speed matters, as in games/chat.
related: [getsockopt, socket, bind]
pitfalls:
  - "optval is not the value directly — you pass the address (pointer) of the variable holding the value. optlen is the size of that variable."
  - "SO_REUSEADDR only means something if set before bind. Enabling it after bind is too late."
  - "TCP_NODELAY is not at level SOL_SOCKET; it is used with IPPROTO_TCP."
keywords: [setsockopt, so_reuseaddr, tcp_nodelay, nagle, socket option]
last_updated: "2026-12-30"
---

## Prototype

```c
int setsockopt(
  SOCKET     s,
  int        level,
  int        optname,
  const char *optval,
  int        optlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket to adjust |
| level | <span class="sal sal-in">[in]</span> | int | Which layer the option belongs to. `SOL_SOCKET` for socket level, `IPPROTO_TCP` for TCP level |
| optname | <span class="sal sal-in">[in]</span> | int | Option name, e.g. `SO_REUSEADDR`, `TCP_NODELAY` (only in winsock2.h) |
| optval | <span class="sal sal-in">[in]</span> | const char* | Pointer to the value to set. `BOOL` or `int` for on/off options |
| optlen | <span class="sal sal-in">[in]</span> | int | Size in bytes of the value optval points to, e.g. `sizeof(int)` |

## Values

**[level, optname (SO_*), optname (TCP_*), optname (IP_*) Values →](/gwapi/en/api/setsockopt/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | Number of a network connection. Similar to a handle but not a handle — close it with closesocket |
| `int` | 32-bit integer (can be negative) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | An address of a place in memory. Not the data itself, but where the data is. Like a slip of paper with a home address — the paper is not the house |
| **Socket** | Number of a network connection. Not a handle; close it with closesocket |

## Return value

On success `0`; on failure `SOCKET_ERROR`. Check the reason with `WSAGetLastError()` — a wrong level/optname pairing typically gives `WSAENOPROTOOPT`.

## Example

```c
int yes = 1;
setsockopt(s, SOL_SOCKET, SO_REUSEADDR, (char*)&yes, sizeof(yes));

// disable Nagle — send small data immediately without waiting
setsockopt(s, IPPROTO_TCP, TCP_NODELAY, (char*)&yes, sizeof(yes));
```
