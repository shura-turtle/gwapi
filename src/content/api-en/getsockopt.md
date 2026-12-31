---
name: getsockopt
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Reads back the value of an option set on a socket. Use this if you want to check whether what you turned on with setsockopt really took effect.
why_use: >-
  Used when you want to know the current setting, or when a non-blocking connect has finished and you want to check with `SO_ERROR` whether the connect succeeded.
related: [setsockopt, socket, connect]
pitfalls:
  - "optlen goes both in and out (in/out). Before calling, put the buffer size in it; when it returns, it has become the size actually written."
  - "Call it with optlen left at 0 and you get nothing. Fill it in with sizeof first."
keywords: [getsockopt, so_error, read socket option]
last_updated: "2026-12-30"
---

## Prototype

```c
int getsockopt(
  SOCKET s,
  int    level,
  int    optname,
  char   *optval,
  int    *optlen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket to read from |
| level | <span class="sal sal-in">[in]</span> | int | The layer, such as `SOL_SOCKET` or `IPPROTO_TCP` |
| optname | <span class="sal sal-in">[in]</span> | int | The option to read. For example `SO_REUSEADDR`, `SO_ERROR` |
| optval | <span class="sal sal-out">[out]</span> | char* | Address of the buffer that receives the value |
| optlen | <span class="sal sal-inout">[in, out]</span> | int* | On the way in, the buffer size; on the way out, the size of the value actually received |

## Values

**[level, optname (SO_*), optname (TCP_*), optname (IP_*) Values →](/gwapi/en/api/getsockopt/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Similar to a handle but not a handle — use closesocket to close it |
| `int` | A 32-bit integer (can be negative) |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` on failure. Check with `WSAGetLastError()`. Careful — reading `SO_ERROR` clears the pending error; you can only read it once.

## Example

```c
int err = 0;
int len = sizeof(err);
getsockopt(s, SOL_SOCKET, SO_ERROR, (char*)&err, &len);
if (err == 0) { /* connect succeeded */ }
```
