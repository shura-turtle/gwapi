---
name: shutdown
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Politely closes one side of a connection — the sending side or the receiving side. The socket itself is not closed yet.
why_use: >-
  Used when you want to tell the other side "I have nothing more to send" and keep waiting for what it sends back. The first step of a graceful close so data is not lost.
related: [closesocket, send, recv]
pitfalls:
  - "shutdown alone does not close the socket. It really closes only when you finally call closesocket."
  - "After SD_SEND, you can no longer send on that socket."
keywords: [shutdown, graceful close, sd_send, sd_both]
last_updated: "2026-12-30"
---

## Prototype

```c
int shutdown(
  SOCKET s,
  int    how
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The connected socket to shut down |
| how | <span class="sal sal-in">[in]</span> | int | `SD_RECEIVE` = close the receiving side, `SD_SEND` = close the sending side, `SD_BOTH` = close both sides |

## Values

All values used on this page are collected here — no need to look elsewhere.

### how — SD_* values

| Name | Hex | Meaning |
|---|---|---|
| `SD_RECEIVE` | `0x0 (0)` | Close receiving |
| `SD_SEND` | `0x1 (1)` | Close sending (sends FIN) |
| `SD_BOTH` | `0x2 (2)` | Close both |

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | Number of a network connection. Similar to a handle but not a handle — close it with closesocket |
| `int` | 32-bit integer (can be negative) |
| **Socket** | Number of a network connection. Not a handle; close it with closesocket |

## Return value

On success `0`; on failure `SOCKET_ERROR`. Check with `WSAGetLastError()` — calling it on a socket that is not connected yet gives `WSAENOTCONN`.

## Example

```c
// Graceful close: stop sending, read until the other side closes, then close
shutdown(s, SD_SEND);
char buf[1024];
while (recv(s, buf, sizeof(buf), 0) > 0) { /* read the rest */ }
closesocket(s);
```
