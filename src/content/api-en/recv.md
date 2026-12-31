---
name: recv
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Receives data from a connected socket. Each call gets only as much as the other side sent and as much as fits in the buffer.
why_use: >-
  Both server and client use it to read data. To get a whole message you usually collect it by reading in a loop.
related: [send, accept, connect]
pitfalls:
  - "A return of 0 means the other side closed the connection — it is not an error, but you must exit the loop."
  - "Do not assume one recv gets the full message — partial recv is normal. Collect it with a protocol that knows the length."
keywords: [recv, receive, read, partial recv]
last_updated: "2026-12-30"
---

## Prototype

```c
int recv(
  SOCKET s,
  char   *buf,
  int    len,
  int    flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | The connected socket |
| buf | <span class="sal sal-out">[out]</span> | char* | Buffer that receives it |
| len | <span class="sal sal-in">[in]</span> | int | Buffer size |
| flags | <span class="sal sal-in">[in]</span> | int | Normally `0`. `MSG_PEEK` just looks without removing it |

## Values

**[flags (MSG_*) Values →](/gwapi/en/api/recv/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SOCKET` | The number of a network connection. It resembles a handle but is not one — close it with closesocket |
| `int` | A 32-bit integer (can be negative) |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |
| **Flags** | Options switched on/off one bit at a time. Combine them with `|` (OR), e.g. `GENERIC_READ | GENERIC_WRITE` |
| **Socket** | The number of a network connection. Not a handle; close it with closesocket |

## Return value

The number of bytes received. `0` = the other side has closed. `SOCKET_ERROR` = failure; check `WSAGetLastError()`.

## Example

```c
char buf[4096];
int n = recv(s, buf, sizeof(buf), 0);
if (n > 0) { /* got n bytes */ }
else if (n == 0) { /* the other side has closed */ }
else { printf("recv fail: %d\n", WSAGetLastError()); }
```



## Malicious usage

**Attacker view** — **Technique — Receiving C2 commands and payloads (MITRE ATT&CK T1071, T1105 Ingress Tool Transfer).** Because `recv` is the function that receives data from a server, malware waits here for the attacker's commands (steal a file, take a screenshot, download another tool, and so on). The next-stage malware or a hacking tool itself can also be downloaded through this channel. The received data is usually encrypted, so just watching the network does not reveal the commands.

**Defender view** — Be suspicious if connections to an unknown destination in Sysmon Event ID 3 (NetworkConnect) are followed in succession by a new executable file appearing with Sysmon Event ID 11 (FileCreate) and a new process starting with Event ID 1 (ProcessCreate). Also check the download size and content type in the proxy log.

Defense — inspect downloads from unknown destinations at the proxy and restrict executable downloads.
