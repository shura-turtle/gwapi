---
name: WSASend
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  A more powerful version of `send()`. It can gather buffer pieces and send them in one go, and overlapped (async) sending works too.
why_use: >-
  Used when you want to send data split into pieces, like a header and body, in one go without copying, or when you do not want the program to stop before sending finishes.
related: [send, WSARecv, WSASocketW, WSAGetLastError]
pitfalls:
  - "On overlapped, SOCKET_ERROR + WSA_IO_PENDING coming back is not a failure — it is still sending, and the event/completion routine will notify you when it finishes."
  - "Do not assume everything is sent in one go — a partial send can happen; check how many bytes were sent."
  - "A socket used for overlapped must be created with WSA_FLAG_OVERLAPPED. Do not delete or modify the buffers until it finishes."
keywords: [wsasend, send, wsabuf, overlapped, scatter gather]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSASend(
  SOCKET                             s,
  LPWSABUF                           lpBuffers,
  DWORD                              dwBufferCount,
  LPDWORD                            lpNumberOfBytesSent,
  DWORD                              dwFlags,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | A connected socket |
| lpBuffers | <span class="sal sal-in">[in]</span> | LPWSABUF | Array of `WSABUF` to send. Each one has `buf` and `len` |
| dwBufferCount | <span class="sal sal-in">[in]</span> | DWORD | Number of `WSABUF`s |
| lpNumberOfBytesSent | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Returns how many bytes were sent. Can be left `NULL` on overlapped |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Overlapped struct for async sending. `NULL` for blocking |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | Function to call once sent. `NULL` if not needed |

## Values

**[flags (MSG_*) Values →](/gwapi/en/api/wsasend/values/)**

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
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`0` on success, `SOCKET_ERROR` on failure. On overlapped, if `WSAGetLastError()` is `WSA_IO_PENDING` it has started and you just wait for it to finish. Only another error is a real failure.

## Example

```c
char header[] = "HELLO ";
char body[] = "world";
WSABUF bufs[2] = {
    { sizeof(header) - 1, header },
    { sizeof(body) - 1, body }
};
DWORD sent = 0;
if (WSASend(s, bufs, 2, &sent, 0, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// check sent — if not everything was sent yet, send the rest
```


## Malicious usage

**Attacker view** — **Technique — Exfiltration Over C2 Channel (MITRE ATT&CK T1041).** `WSASend` is a function that sends data in overlapped form, and malware uses it to send stolen data to the attacker. Because many buffers can be sent in one go, it is convenient for splitting large files into pieces to send. It is often encrypted/compressed before sending, so just watching the network does not reveal what is being sent. Sending a small beacon can also be done with this function.

**Defender view** — Look at bytes-out volume per process in the proxy/firewall log — a process that normally should not upload sending a lot of data, or outbound far exceeding inbound, is a signal. Sysmon Event ID 3 ties together which process connected where.

Defense — monitor outbound volume and use DLP together with egress filtering.
