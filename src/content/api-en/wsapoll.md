---
name: WSAPoll
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  The modern form of select. You put sockets into one array and watch which ones become ready.
why_use: >-
  select's fd_set only holds 64 and must be rebuilt every loop. WSAPoll is an array, so there is almost no limit on the count and no rebuilding. Better for servers with many sockets.
related: [select, recv, accept]
pitfalls:
  - "Put what you want to wait for in events; what actually happened comes back in revents. Do not mix the two up."
  - "POLLERR/POLLHUP come back even if you did not ask — check these too when checking revents, or you will keep reading a dead socket forever."
  - "It does not exist below Windows Vista. If you must support XP, use select."
keywords: [wsapoll, poll, pollin, pollout, instead of select]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAPoll(
  WSAPOLLFD *fdArray,
  ULONG     fds,
  INT       timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| fdArray | <span class="sal sal-inout">[in, out]</span> | WSAPOLLFD* | Array of sockets to wait on. Each one has `fd` (socket), `events` (what you want to wait for), `revents` (what actually happened) |
| fds | <span class="sal sal-in">[in]</span> | ULONG | Count in the array |
| timeout | <span class="sal sal-in">[in]</span> | INT | Wait time in milliseconds. `-1` waits forever, `0` returns immediately |

## Values

**[events / revents Values →](/gwapi/en/api/wsapoll/values/)**

## Terms

| Term | Explanation |
|---|---|
| `ULONG` | 32-bit unsigned integer. Used in place of DWORD in NT APIs |
| `INT` | 32-bit integer (can be negative) |
| `int` | 32-bit integer (can be negative) |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

The number of sockets with an event. `0` = the timeout expired. `SOCKET_ERROR` = failure; check `WSAGetLastError()`. Look at each one's `revents` for details — `POLLIN` = can read, `POLLOUT` = can send, `POLLERR` = an error occurred.

## Example

```c
WSAPOLLFD pfd;
pfd.fd = s;
pfd.events = POLLIN;
pfd.revents = 0;

int r = WSAPoll(&pfd, 1, 5000);  // wait 5 seconds
if (r > 0 && (pfd.revents & POLLIN)) {
    // data has arrived — you can recv now
}
```
