---
name: WSAWaitForMultipleEvents
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Waits until one of many events (or all of them) signals. Used to watch many sockets with a single thread.
why_use: >-
  Used when you want to wait in one place to see which socket something happened on, without opening a thread per client.
related: [WSACreateEvent, WaitForMultipleObjects]
pitfalls:
  - "One wait can take at most WSA_MAXIMUM_WAIT_EVENTS (64). With more, you must split the wait."
  - "You must also check the return against WSA_WAIT_FAILED — do not take it straight as an index."
keywords: [wait for event, many sockets, wait]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WSAWaitForMultipleEvents(
  DWORD          cEvents,
  const WSAEVENT *lphEvents,
  BOOL           fWaitAll,
  DWORD          dwTimeout,
  BOOL           fAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| cEvents | <span class="sal sal-in">[in]</span> | DWORD | Number of events to wait on. At most `WSA_MAXIMUM_WAIT_EVENTS` (64) |
| lphEvents | <span class="sal sal-in">[in]</span> | WSAEVENT* | Array of events |
| fWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = return only when all signal. `FALSE` = return as soon as one does |
| dwTimeout | <span class="sal sal-in">[in]</span> | DWORD | Time to wait (milliseconds). `WSA_INFINITE` waits until it happens |
| fAlertable | <span class="sal sal-in">[in]</span> | BOOL | Normally `FALSE`. With `TRUE` it can also wake because of an I/O completion routine |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value — WSA_WAIT_* results

| Name | Hex | Meaning |
|---|---|---|
| `WSA_WAIT_EVENT_0 + i` | `0x00000000 + i` | Event number i has signaled |
| `WSA_WAIT_IO_COMPLETION` | `0x000000C0 (192)` | Woke up because of an I/O completion |
| `WSA_WAIT_TIMEOUT` | `0x00000102 (258)` | Time ran out |
| `WSA_WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failure — check with WSAGetLastError() |
| `WSA_INFINITE` | `0xFFFFFFFF` | Wait until it finishes |
| `WSA_MAXIMUM_WAIT_EVENTS` | `0x40 (64)` | The most events you can wait on at once |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `WSAEVENT` | Handle of a Winsock event — from WSACreateEvent, closed with WSACloseEvent |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `int` | 32-bit integer (can be negative) |

## Return value

If `fWaitAll` is `FALSE`, it returns the index of the signaled event in the form `WSA_WAIT_EVENT_0 + i` (i is the position in the array). If the time expires it returns `WSA_WAIT_TIMEOUT`, and on failure `WSA_WAIT_FAILED`, and you check `WSAGetLastError()`.

## Example

```c
WSAEVENT events[2] = { ev1, ev2 };
DWORD r = WSAWaitForMultipleEvents(2, events, FALSE, 5000, FALSE);
if (r == WSA_WAIT_TIMEOUT) { /* 5 seconds are up */ }
else if (r == WSA_WAIT_FAILED) { printf("fail: %d\n", WSAGetLastError()); }
else { int i = r - WSA_WAIT_EVENT_0; /* events[i] signaled */ }
```
