---
name: send
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Sends data from a connected socket. In TCP, data goes as a stream — there is no guarantee the other side receives it in the same pieces it was sent in.
why_use: >-
  Both client and server use it to send data.
related: [recv, connect, accept]
pitfalls:
  - "Send does not guarantee sending everything requested — partial sends happen. Look at the return value and loop to resend the remainder."
  - "If the other side has closed, WSAECONNRESET (10054) tends to occur."
keywords: [send, send data, tcp, partial send]
last_updated: "2026-12-30"
---

## Prototype

```c
int send(
  SOCKET     s,
  const char *buf,
  int        len,
  int        flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | Connected socket |
| buf | <span class="sal sal-in">[in]</span> | const char* | Data to send |
| len | <span class="sal sal-in">[in]</span> | int | Number of bytes |
| flags | <span class="sal sal-in">[in]</span> | int | Usually `0` |

## Values

**[flags (MSG_*) Values →](/gwapi/en/api/send/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. Similar to a handle but not a handle — use closesocket to close it |
| `int` | 32-bit integer (can be negative) |
| **Flags** | Options switched on/off bit by bit. Combine them with `\|` (OR), for example `GENERIC_READ \| GENERIC_WRITE` |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

The number of bytes actually sent. On failure `SOCKET_ERROR` + `WSAGetLastError()`. **Important:** it can return less than requested (partial send).

## Example — loop until everything is sent

```c
int sent = 0;
while (sent < len) {
    int n = send(s, buf + sent, len - sent, 0);
    if (n == SOCKET_ERROR) { /* check WSAGetLastError */ break; }
    sent += n;
}
```



## Malicious usage

**Attacker view** — **Technique — Exfiltration Over C2 Channel (MITRE ATT&CK T1041) and sending C2 data (T1071).** Because `send` is the function that sends data out through a socket, it is used to send stolen documents, passwords, and screenshots to the attacker. Before sending, the data is often encrypted or compressed, so capturing it in transit shows no meaning. Sending small beacons also uses this same function, and when the data volume grows large it is likely exfiltration.

**Defender view** — Sysmon Event ID 3 shows only the connection, not the volume, so look at the bytes-out volume in proxy/firewall logs. A process that should not normally upload sending a lot of data, with outbound far exceeding inbound, is a signal. DLP tools also help here.

Defense — monitor outbound data volume per process and set alerts for unusual large uploads.
