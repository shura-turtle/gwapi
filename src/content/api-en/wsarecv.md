---
name: WSARecv
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  A more powerful version of `recv()`. It can split incoming data across buffer pieces, and overlapped (async) receiving works too.
why_use: >-
  Used when you do not want the program to stop while waiting for data, or when you want to store incoming data in separate places.
related: [recv, WSASend, WSASocketW, WSAGetLastError]
pitfalls:
  - "On overlapped, SOCKET_ERROR + WSA_IO_PENDING coming back is not a failure — it is still receiving, and the event/completion routine will notify you when data arrives."
  - "If the byte count received is 0, the other side has closed the connection. And do not assume you get the full message in one go — partial recv is normal."
  - "A socket used for overlapped must be created with WSA_FLAG_OVERLAPPED. Keep the buffers alive until it finishes."
keywords: [wsarecv, recv, receive, wsabuf, overlapped, scatter gather]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSARecv(
  SOCKET                             s,
  LPWSABUF                           lpBuffers,
  DWORD                              dwBufferCount,
  LPDWORD                            lpNumberOfBytesRecvd,
  LPDWORD                            lpFlags,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | A connected socket |
| lpBuffers | <span class="sal sal-inout">[in, out]</span> | LPWSABUF | Array of `WSABUF` to receive into. Each one has `buf` and `len` |
| dwBufferCount | <span class="sal sal-in">[in]</span> | DWORD | Number of `WSABUF`s |
| lpNumberOfBytesRecvd | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Returns how many bytes were received. Can be left `NULL` on overlapped |
| lpFlags | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Pointer to the flags. Normally pass the address of a variable holding `0` |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Overlapped struct for async receiving. `NULL` for blocking |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | Function to call once received. `NULL` if not needed |

## Values

**[flags (MSG_*) Values →](/gwapi/en/api/wsarecv/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Like a handle but not a handle — use closesocket to close it |
| `LPWSABUF` | Address of a Winsock buffer struct (size + address) — for sending/receiving data in pieces |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `LPWSAOVERLAPPED` | Address of a Winsock async I/O struct |
| `LPWSAOVERLAPPED_COMPLETION_ROUTINE` | Address of your function (callback) that Windows calls back when the async I/O finishes |
| `int` | 32-bit integer (can be negative) |
| **Pointer** | The address of a place in memory. Not the data itself, but where the data is. Like a sheet with a house address on it — the sheet is not the house |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Flags** | Setting options on/off with one bit each. Combine them with `\|` (OR), for example `GENERIC_READ \| GENERIC_WRITE` |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`0` on success, `SOCKET_ERROR` on failure. On overlapped, if `WSAGetLastError()` is `WSA_IO_PENDING` it has started and you just wait for it to finish. Only another error is a real failure.

## Example

```c
char buf[4096];
WSABUF wbuf = { sizeof(buf), buf };
DWORD got = 0, flags = 0;
if (WSARecv(s, &wbuf, 1, &got, &flags, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
} else if (got == 0) {
    /* the other side closed */
}
// got bytes received — if you need more, read in a loop and collect
```


## Malicious usage

**Attacker view** — **Technique — receiving C2 commands (MITRE ATT&CK T1071) and downloading tools (T1105).** `WSARecv` is a function that receives data in overlapped form, so malware uses it to wait for and take the attacker's commands. Being async, it can do other work while waiting for commands. The next-stage payload or hacking tool is also often downloaded this way and run in memory only, sometimes leaving no file on disk.

**Defender view** — Look at the correlation of Sysmon Event ID 3 (NetworkConnect) followed by Event ID 1 (ProcessCreate) or Event ID 11 (FileCreate) with a new executable appearing. Also check download volume and unknown destinations in the proxy log.

Defense — inspect downloads at the proxy and block executables from unknown sources running, with application control.
