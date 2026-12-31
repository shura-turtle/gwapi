---
name: connect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Starts a connection from the client side to a server. You supply the
  server's IP + port.
why_use: >-
  The key step in a TCP client program. Only after connect succeeds can
  you send/recv.
related: [socket, getaddrinfo, send, recv]
pitfalls:
  - "Do not pass the IP as a plain string — convert it into sockaddr_in with inet_pton(), or use getaddrinfo."
  - "If the server is down, you get WSAECONNREFUSED (10061)."
keywords: [connect, client, tcp]
last_updated: "2026-12-30"
---

## Prototype

```c
int connect(
  SOCKET         s,
  const sockaddr *name,
  int            namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The socket from socket() |
| name | <span class="sal sal-in">[in]</span> | sockaddr* | The server's IP + port |
| namelen | <span class="sal sal-in">[in]</span> | int | Size of the address struct |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* values →](/gwapi/en/api/connect/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Similar to a handle but not one — close it with closesocket |
| `sockaddr` | Network address struct — IP + port bundled together |
| `int` | 32-bit integer (can be negative) |
| **Struct** | A bundle of related data. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

`0` on success, `SOCKET_ERROR` + `WSAGetLastError()` on failure.

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);
if (connect(s, (sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    printf("connect fail: %d\n", WSAGetLastError());
}
```

## Malicious usage

**Attacker view** — **Technique — C2 beaconing (MITRE ATT&CK T1071).** `connect` is the step that actually connects a socket to the attacker's server. Malware reconnecting to its server on every boot or every few minutes to ask "I'm still here, any orders?" is called beaconing. To make it harder to catch, the timing often includes jitter (random variation) instead of being exact. The conceptual chain is a cycle: create a socket, connect to the server, wait for orders, carry them out, reconnect.

**Defender view** — Look in Sysmon Event ID 3 (NetworkConnect) and firewall/proxy logs for repeated connections to the same destination at regular intervals. Even with jitter, the average interval tends to stay consistent. Unknown IPs, foreign hosting, and unusual ports are also signals.

Defense — use egress filtering, force traffic through a proxy, and alert in network monitoring on regular-interval connections like beacons.
