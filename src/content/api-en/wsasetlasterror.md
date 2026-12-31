---
name: WSASetLastError
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Sets this thread's Winsock error code yourself. When `WSAGetLastError()` is called later, it returns this code.
why_use: >-
  Used when an error happens inside your own library/function and you want to leave a code so the caller can check it with `WSAGetLastError()`. Ordinary programs rarely need it.
related: [WSAGetLastError, socket]
pitfalls:
  - "The error code is separate for each thread — setting it on this thread does not affect another thread."
  - "The code you set will be replaced with a new one if the next Winsock function fails."
  - "Use it only for Winsock errors — for an ordinary Windows error, use SetLastError()."
keywords: [wsasetlasterror, set error code, winsock error]
last_updated: "2026-12-30"
---

## Prototype

```c
void WSAAPI WSASetLastError(
  int iError
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| iError | <span class="sal sal-in">[in]</span> | int | The error code to set. For example `WSAEINVAL`, `WSAECONNREFUSED` |

## Values

**[All WSA error code Values →](/gwapi/en/api/wsasetlasterror/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |

## Return value

Returns nothing (`void`). The code you set can be read back with `WSAGetLastError()`.

## Example

```c
// Leaving an error in your own function
if (s == INVALID_SOCKET) {
    WSASetLastError(WSAEINVAL);
    return SOCKET_ERROR;
}
// Now the caller can check with WSAGetLastError()
```
