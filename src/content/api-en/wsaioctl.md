---
name: WSAIoctl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Commands a socket's special behaviors with a control code. Used for things like switching to nonblocking or capturing all network traffic.
why_use: >-
  Used when you need a socket setting/action the normal APIs cannot do. For example switching to nonblocking with `FIONBIO`, or capturing packets with `SIO_RCVALL`.
related: [WSASocketW, socket, WSAEventSelect, WSAGetLastError]
pitfalls:
  - "SIO_RCVALL needs admin rights and must be used on a raw socket — running as an ordinary user will fail."
  - "Each control code has a different input/output buffer form — check carefully per code; getting it wrong tends to fail."
  - "WSA_IO_PENDING coming back on overlapped is not a failure — it is still working."
keywords: [wsaioctl, ioctl, fionbio, nonblocking, sio_rcvall, packet capture]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAIoctl(
  SOCKET                             s,
  DWORD                              dwIoControlCode,
  LPVOID                             lpvInBuffer,
  DWORD                              cbInBuffer,
  LPVOID                             lpvOutBuffer,
  DWORD                              cbOutBuffer,
  LPDWORD                            lpcbBytesReturned,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket to control |
| dwIoControlCode | <span class="sal sal-in">[in]</span> | DWORD | Control code. For example `FIONBIO`, `SIO_RCVALL`, `SIO_KEEPALIVE_VALS` |
| lpvInBuffer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Input data to give the code. `NULL` if not needed |
| cbInBuffer | <span class="sal sal-in">[in]</span> | DWORD | Input buffer size (bytes) |
| lpvOutBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Buffer that receives the answer. `NULL` if not needed |
| cbOutBuffer | <span class="sal sal-in">[in]</span> | DWORD | Output buffer size (bytes) |
| lpcbBytesReturned | <span class="sal sal-out">[out]</span> | LPDWORD | Returns how many bytes were actually received in the output |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Overlapped struct for doing it async. `NULL` for blocking |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | Function to call when it finishes. `NULL` if not needed |

## Values

**[dwIoControlCode (SIO_*) Values →](/gwapi/en/api/wsaioctl/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Like a handle but not a handle — use closesocket to close it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `LPDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `LPWSAOVERLAPPED` | Address of a Winsock async I/O struct |
| `LPWSAOVERLAPPED_COMPLETION_ROUTINE` | Address of your function (callback) that Windows calls back when the async I/O finishes |
| `int` | 32-bit integer (can be negative) |
| `u_long` | 32-bit unsigned integer — used for IP addresses |
| **Buffer** | A place in memory where data is held temporarily. Its size must be set in advance; if it is too small the data is cut off / overflows |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`0` on success, `SOCKET_ERROR` on failure. Check the reason with `WSAGetLastError()`. On overlapped, `WSA_IO_PENDING` means it is still working.

## Example

```c
// Switching the socket to nonblocking
u_long on = 1;
DWORD returned = 0;
if (WSAIoctl(s, FIONBIO, &on, sizeof(on),
             NULL, 0, &returned, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// on = 0 makes it blocking again
```
