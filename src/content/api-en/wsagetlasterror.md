---
name: WSAGetLastError
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Returns the error code for why the last Winsock function failed. In network code, this is the one to use for checking errors.
why_use: >-
  Used to find the reason whenever `socket`/`connect`/`send` and the like fail. Some codes like `WSAEWOULDBLOCK` are not failures but show a state.
related: [WSASetLastError, socket, connect, send, recv]
pitfalls:
  - "Call it immediately after the failing function — if you call another Winsock function in between, the error code can change."
  - "Do not check a Winsock error with GetLastError() — check it with this. The codes start with WSA (for example WSAECONNREFUSED)."
  - "The error code is separate for each thread — you cannot see another thread's error from here."
keywords: [wsagetlasterror, error code, winsock error, wsaewouldblock]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAGetLastError(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | void | No parameter needed |

## Values

**[All WSA error code Values →](/gwapi/en/api/wsagetlasterror/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `sockaddr` | Network address struct — IP + port together |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |

## Return value

The last Winsock error code that failed on this thread. For example `WSAECONNREFUSED` (the other side refused), `WSAETIMEDOUT` (time ran out), `WSAEWOULDBLOCK` (on nonblocking, not ready yet).

## Example

```c
if (connect(s, (struct sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    int err = WSAGetLastError();  // take it immediately
    printf("connect fail: %d\n", err);
}
```
