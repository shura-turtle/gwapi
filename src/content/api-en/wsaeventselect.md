---
name: WSAEventSelect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Tells an event object to signal when something happens on a socket. You can wait without stopping for data arriving, connections coming in, and so on.
why_use: >-
  Used when you want to watch many sockets with a single thread. You wait together with `WSAWaitForMultipleEvents` and check which socket had what happen.
related: [socket, accept, connect, recv, WSAGetLastError]
pitfalls:
  - "Calling this automatically makes the socket nonblocking — WSAEWOULDBLOCK coming back from send/recv is normal."
  - "When the event signals, you must check what happened with WSAEnumNetworkEvents() and clear it — if you do not clear it, the event stays signaled."
  - "Passing 0 for lNetworkEvents and NULL for hEventObject stops the watching."
keywords: [wsaeventselect, fd_read, fd_accept, event, nonblocking, async]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAEventSelect(
  SOCKET   s,
  WSAEVENT hEventObject,
  long     lNetworkEvents
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket to watch |
| hEventObject | <span class="sal sal-in">[in]</span> | WSAEVENT | The event to signal when something happens (create it with `WSACreateEvent()`) |
| lNetworkEvents | <span class="sal sal-in">[in]</span> | long | The events to watch. Combine `FD_READ` (data has arrived), `FD_WRITE` (can send), `FD_ACCEPT` (a connection has come in), `FD_CONNECT` (connected), `FD_CLOSE` (the other side closed) with `\|` |

## Values

**[lNetworkEvents (FD_*) Values →](/gwapi/en/api/wsaeventselect/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Like a handle but not a handle — use closesocket to close it |
| `WSAEVENT` | Handle of a Winsock event — from WSACreateEvent, closed with WSACloseEvent |
| `int` | 32-bit integer (can be negative) |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` on failure. Check the reason with `WSAGetLastError()`. When the event signals, call `WSAEnumNetworkEvents()` to check what happened; that also clears the event.

## Example

```c
WSAEVENT ev = WSACreateEvent();
if (WSAEventSelect(s, ev, FD_READ | FD_CLOSE) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// wait on ev with WSAWaitForMultipleEvents,
// when it signals, check with WSAEnumNetworkEvents(s, ev, &events)
```
