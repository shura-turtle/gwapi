---
name: select
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Watches many sockets at the same time. You can know which socket has data arriving and which can send, without blocking on each one.
why_use: >-
  Used when one server wants to handle many clients without splitting into many threads. Instead of getting stuck in recv, it reads only the sockets that are ready.
related: [WSAPoll, recv, accept]
pitfalls:
  - "When it returns, the fd_sets have already been modified — only the ready ones remain. Rebuild them fresh with FD_ZERO/FD_SET on every loop."
  - "nfds is ignored on Windows (on Linux it matters). It can be left as 0."
  - "One fd_set holds at most 64 sockets (FD_SETSIZE). For more, use WSAPoll."
keywords: [select, fd_set, fd_zero, fd_isset, multiplexing, watch]
last_updated: "2026-12-30"
---

## Prototype

```c
int select(
  int           nfds,
  fd_set        *readfds,
  fd_set        *writefds,
  fd_set        *exceptfds,
  const timeval *timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nfds | <span class="sal sal-in">[in]</span> | int | Not used on Windows; can be left as `0` |
| readfds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | Sockets to watch for data being readable. `NULL` if not needed |
| writefds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | Sockets to watch for being able to send. `NULL` if not needed |
| exceptfds | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | fd_set* | Sockets to watch for errors. `NULL` if not needed |
| timeout | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const timeval* | How long to wait at most. `NULL` waits forever, 0 returns immediately |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `FD_SETSIZE` | `0x40 (64)` | Maximum sockets that can be put in one fd_set |
| `SOCKET_ERROR` | `-1` | Value returned on failure |
| `0` | `0x0` | Timeout — no socket is ready |

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| **Struct** | A template grouping related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0 meaning nothing/not provided. For a pointer, it points nowhere |

## Return value

The number of ready sockets. `0` = the timeout expired and nothing happened. `SOCKET_ERROR` = failed; check `WSAGetLastError()`. Check which ones are ready one by one with `FD_ISSET`.

## Example

```c
fd_set rfds;
FD_ZERO(&rfds);
FD_SET(s, &rfds);

struct timeval tv = {5, 0};  // wait 5 seconds
int r = select(0, &rfds, NULL, NULL, &tv);
if (r > 0 && FD_ISSET(s, &rfds)) {
    // data has arrived — recv can be done
}
```
