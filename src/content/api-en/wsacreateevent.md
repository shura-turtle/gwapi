---
name: WSACreateEvent
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Creates a new event for Winsock. Used like a signal bell to wait for things happening on a socket, such as data arriving or a connection coming in.
why_use: >-
  Used when you pair a socket with an event via WSAEventSelect and want to wait without blocking the thread, waking only when something happens.
related: [WSAWaitForMultipleEvents, CreateEventW]
pitfalls:
  - "It is a manual-reset event — once signaled, you must bring it back down yourself with WSAResetEvent(); it does not fall automatically."
  - "To close it, do not use CloseHandle; use WSACloseEvent()."
  - "On failure it returns WSA_INVALID_EVENT, not INVALID_HANDLE_VALUE."
keywords: [wsa event, create event, wsaeventselect]
last_updated: "2026-12-30"
---

## Prototype

```c
WSAEVENT WSACreateEvent(void);
```

## Parameters

No parameters. The event created is manual-reset and starts out not signaled (nonsignaled).

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Event state

| Name | Hex | Meaning |
|---|---|---|
| `WSA_INVALID_EVENT` | `NULL` | The value returned on failure |
| `TRUE (signaled)` | `0x1` | SetEvent has been called / the wait is over |
| `FALSE (nonsignaled)` | `0x0` | It has been reset / not finished yet |

## Terms

| Term | Explanation |
|---|---|
| `WSAEVENT` | Handle of a Winsock event — from WSACreateEvent, closed with WSACloseEvent |

## Return value

`WSAEVENT` on success, `WSA_INVALID_EVENT` on failure. Check the reason with `WSAGetLastError()`. Close it with `WSACloseEvent()` when done.

## Example

```c
WSAEVENT ev = WSACreateEvent();
if (ev == WSA_INVALID_EVENT) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
/* pair it with WSAEventSelect(s, ev, FD_READ) */
WSACloseEvent(ev);
```
