---
name: WSAConnect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  A more powerful version of `connect()`. Besides connecting to the server, it can send/receive a little data while connecting and set QOS.
why_use: >-
  Use it only when you need caller/callee data or QOS. For a plain TCP connection, `connect()` is simpler.
related: [connect, socket, WSASocketW, WSAGetLastError]
pitfalls:
  - "On a nonblocking socket, SOCKET_ERROR + WSAEWOULDBLOCK is not a failure — it is still connecting. Wait for it to finish with FD_CONNECT or select()."
  - "Most protocols do not support caller/callee data and QOS — leave them NULL if you do not need them."
keywords: [wsaconnect, connect, qos, caller data]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAConnect(
  SOCKET                s,
  const struct sockaddr *name,
  int                   namelen,
  LPWSABUF              lpCallerData,
  LPWSABUF              lpCalleeData,
  LPQOS                 lpSQOS,
  LPQOS                 lpGQOS
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | A socket that is not connected yet |
| name | <span class="sal sal-in">[in]</span> | const sockaddr* | Address and port of the server to connect to |
| namelen | <span class="sal sal-in">[in]</span> | int | Size of `name` (bytes) |
| lpCallerData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSABUF | Data you want to send while connecting. `NULL` if not needed |
| lpCalleeData | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSABUF | For receiving data the other side sends back. `NULL` if not needed |
| lpSQOS | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPQOS | QOS for this connection. `NULL` if not needed |
| lpGQOS | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPQOS | QOS for the socket group. `NULL` if not needed |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/en/api/wsaconnect/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Like a handle but not a handle — use closesocket to close it |
| `sockaddr` | Network address struct — IP + port together |
| `int` | 32-bit integer (can be negative) |
| `LPWSABUF` | Address of a Winsock buffer struct (size + address) — for sending/receiving data in pieces |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`0` on success, `SOCKET_ERROR` on failure. Check the reason with `WSAGetLastError()`. On nonblocking, `WSAEWOULDBLOCK` means it is still connecting.

## Example

```c
struct sockaddr_in addr = {0};
addr.sin_family = AF_INET;
addr.sin_port = htons(80);
inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);

if (WSAConnect(s, (struct sockaddr*)&addr, sizeof(addr),
               NULL, NULL, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
```


## Malicious usage

**Attacker view** — **Technique — C2 beaconing (MITRE ATT&CK T1071.001/.004).** `WSAConnect` is a Winsock function that connects to a server with overlapped I/O, used in place of `connect` in a malware C2 cycle. The beaconing pattern is the same — reconnecting to the server at intervals, with jitter added to hide the regularity of the timing. Being able to include data like machine details in the first packet as connect data is also convenient for malware.

**Defender view** — A pattern of repeatedly connecting to the same destination in Sysmon Event ID 3 (NetworkConnect), and unknown domains in the proxy/DNS log. If the average interval is regular with only a little jitter, it is probably a beacon.

Defense — force egress through the proxy and alert in monitoring on connections that reconnect at regular intervals.
