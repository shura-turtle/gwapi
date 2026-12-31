---
name: WSAStartup
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Starts Winsock up. On Windows, if you want to use network sockets, you must call this once first, before calling other socket APIs. Calling socket() without calling this fails.
why_use: >-
  A Windows habit unlike Linux. It negotiates the version and starts the Winsock DLL in your process. Call it once at the start of the program, and close with WSACleanup when done.
related: [WSACleanup, socket]
pitfalls:
  - "Using a socket without calling WSAStartup fails with WSAENOTINITIALISED (10093) — the most common beginner mistake."
  - "Do not check the error with GetLastError. WSAStartup itself returns the error code, and you must not use WSAGetLastError either."
keywords: [start winsock, start of network, wsadata]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAStartup(
  WORD      wVersionRequired,
  LPWSADATA lpWSAData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wVersionRequired | <span class="sal sal-in">[in]</span> | WORD | The Winsock version you want. Normally `MAKEWORD(2,2)` |
| lpWSAData | <span class="sal sal-out">[out]</span> | LPWSADATA | Struct the version details are written back into. Normally no need to look at it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### wVersionRequested — Winsock version

| Name | Hex | Meaning |
|---|---|---|
| `MAKEWORD(2,2)` | `0x0202` | Winsock 2.2 — the most used |
| `MAKEWORD(2,0)` | `0x0200` | Winsock 2.0 |
| `MAKEWORD(1,1)` | `0x0101` | Winsock 1.1 (old) |
| `MAKEWORD(1,0)` | `0x0100` | Winsock 1.0 |

The low byte is the major version, the high byte is the minor version.

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success. On failure it returns the error code itself (for example `WSAVERNOTSUPPORTED`). This API alone is special — do not use `WSAGetLastError()`.

## Example

```c
WSADATA wsa;
int r = WSAStartup(MAKEWORD(2, 2), &wsa);
if (r != 0) { printf("WSAStartup fail: %d\n", r); return 1; }
/* ... sockets can be used now ... */
WSACleanup();
```

