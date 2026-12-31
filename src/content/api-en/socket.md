---
name: socket
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Creates a new socket. A socket is like a ticket for network communication — like a file handle; only with it can you connect/send/recv.
why_use: >-
  All TCP clients/servers and UDP programs start here. Which protocol to use is chosen here.
related: [WSAStartup, connect, bind, closesocket]
pitfalls:
  - "Do not check the return against NULL. On failure it returns INVALID_SOCKET."
  - "A SOCKET is not a HANDLE — do not use CloseHandle; use closesocket."
keywords: [create socket, tcp, udp, af_inet]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET socket(
  int af,
  int type,
  int protocol
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| af | <span class="sal sal-in">[in]</span> | int | Address family. `AF_INET` for IPv4, `AF_INET6` for IPv6 |
| type | <span class="sal sal-in">[in]</span> | int | `SOCK_STREAM` for TCP, `SOCK_DGRAM` for UDP |
| protocol | <span class="sal sal-in">[in]</span> | int | Normally `IPPROTO_TCP` / `IPPROTO_UDP`, or `0` (guessed from the type) |

## Values

**[af (AF_*), type (SOCK_*), protocol (IPPROTO_*) Values →](/gwapi/en/api/socket/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `SOCKET` | Number of a network connection. Similar to a handle but not a handle — close it with closesocket |
| **Socket** | Number of a network connection. Not a handle; close it with closesocket |

## Return value

On success a `SOCKET`; on failure `INVALID_SOCKET`. Check the reason with `WSAGetLastError()` — Winsock errors are not `GetLastError()`.

## Example

```c
SOCKET s = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
if (s == INVALID_SOCKET) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
```



## Malicious usage

**Attacker view** — **Technique — Command and Control (MITRE ATT&CK T1071.001 Web Protocols / T1071.004 DNS, T1095 Non-Application Layer Protocol).** Because `socket` is the most basic step of network communication, almost every malware must first create a socket to connect to a C2 server, exfiltrate data (T1041), or open a reverse shell. With a raw socket it can also speak its own non-HTTP protocol, potentially bypassing proxy inspection. But creating a socket alone is not wrongdoing, since every normal app does it too — where it connects and what it sends are what matter.

**Defender view** — Sysmon Event ID 3 (NetworkConnect) records the process name and destination IP/port, and Windows Filtering Platform Event ID 5156 also shows connection permits. A process that should not normally use the network (e.g. a document reader, script host) opening a socket is a suspicious signal.

Defense — set the outbound firewall to default-deny and open it only for permitted processes and destinations.
