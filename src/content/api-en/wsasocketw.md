---
name: WSASocketW
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  A more powerful version of `socket()`. Besides creating a socket, you can choose whether to use overlapped I/O and which protocol provider to use.
why_use: >-
  Used when you want async (overlapped) send/recv, or want to control the protocol in detail. For normal blocking, `socket()` is enough.
related: [socket, WSASend, WSARecv, closesocket]
pitfalls:
  - "If you want overlapped, you must include WSA_FLAG_OVERLAPPED in dwFlags — without it, WSASend/WSARecv overlapped does not work."
  - "Do not check the return against NULL. On failure it returns INVALID_SOCKET."
  - "If you pass lpProtocolInfo, keep af/type/protocol matching what is in it — if they do not match it tends to fail."
keywords: [wsasocket, overlapped socket, create socket, wsa_flag_overlapped]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET WSAAPI WSASocketW(
  int                af,
  int                type,
  int                protocol,
  LPWSAPROTOCOL_INFOW lpProtocolInfo,
  GROUP              g,
  DWORD              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| af | <span class="sal sal-in">[in]</span> | int | Address family. `AF_INET` for IPv4, `AF_INET6` for IPv6 |
| type | <span class="sal sal-in">[in]</span> | int | `SOCK_STREAM` for TCP, `SOCK_DGRAM` for UDP |
| protocol | <span class="sal sal-in">[in]</span> | int | `IPPROTO_TCP` / `IPPROTO_UDP`, or `0` |
| lpProtocolInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAPROTOCOL_INFOW | Details of the protocol provider you want to use. Normally `NULL` |
| g | <span class="sal sal-in">[in]</span> | GROUP | For a socket group. Normally `0` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `WSA_FLAG_OVERLAPPED` for overlapped I/O, `0` if not needed |

## Values

**[af (AF_*), type (SOCK_*), protocol (IPPROTO_*), dwFlags Values →](/gwapi/en/api/wsasocketw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `SOCKET` | The number of a network connection. Like a handle but not a handle — use closesocket to close it |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`SOCKET` on success, `INVALID_SOCKET` on failure. Check the reason immediately with `WSAGetLastError()`.

## Example

```c
// A TCP socket that can use overlapped I/O
SOCKET s = WSASocketW(AF_INET, SOCK_STREAM, IPPROTO_TCP,
                      NULL, 0, WSA_FLAG_OVERLAPPED);
if (s == INVALID_SOCKET) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
```


## Malicious usage

**Attacker view** — **Technique — C2 communication (MITRE ATT&CK T1071) and malware networking using overlapped I/O.** `WSASocketW` is the advanced Winsock version of `socket` and supports overlapped (async) operations. Malware uses it to handle many C2 connections at once, and some also use it to share a socket into another process (socket sharing). Among the flags you can choose are things like a raw socket that captures all packets, so it is useful on the sniffing side too.

**Defender view** — Connections are visible per process in Sysmon Event ID 3 (NetworkConnect) and WFP Event ID 5156. A process that normally should not use the network opening a connection, or asking for admin rights to use a raw socket, is a signal.

Defense — run with least privilege and restrict outbound connections per process at the firewall.
