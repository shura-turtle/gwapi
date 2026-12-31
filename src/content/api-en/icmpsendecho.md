---
name: IcmpSendEcho
dll: iphlpapi.dll
header: icmpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Sends one ping and waits for the reply — whether the other machine is
  there, how long it took (round-trip time), and with what TTL it came
  back.
why_use: >-
  To check from inside a program whether a machine is alive, you use this
  API directly instead of running ping.exe.
related: [IcmpCreateFile, GetBestRoute, inet_pton]
pitfalls:
  - "ReplyBuffer must be at least sizeof(ICMP_ECHO_REPLY) + RequestSize + 8 — too small and the reply does not fit."
  - "DestinationAddress is an IPAddr (DWORD) in network byte order — convert with inet_pton/inet_addr."
  - "The return value is the number of replies received. 0 means failure — check GetLastError and the Status in ReplyBuffer (IP_REQ_TIMED_OUT means no answer)."
  - "Timeout is in milliseconds. If a firewall blocks ICMP, a live machine still will not answer."
keywords: [send ping, echo request, round trip time]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD IcmpSendEcho(
  HANDLE                 IcmpHandle,
  IPAddr                 DestinationAddress,
  LPVOID                 RequestData,
  WORD                   RequestSize,
  PIP_OPTION_INFORMATION RequestOptions,
  LPVOID                 ReplyBuffer,
  DWORD                  ReplySize,
  DWORD                  Timeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| IcmpHandle | <span class="sal sal-in">[in]</span> | HANDLE | ICMP handle from `IcmpCreateFile` |
| DestinationAddress | <span class="sal sal-in">[in]</span> | IPAddr | IPv4 address to ping (network byte order) |
| RequestData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Data to send. `NULL` if not needed |
| RequestSize | <span class="sal sal-in">[in]</span> | WORD | RequestData size (bytes) |
| RequestOptions | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIP_OPTION_INFORMATION | Options such as TTL/TOS. Normally `NULL` |
| ReplyBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer to receive the `ICMP_ECHO_REPLY` answer |
| ReplySize | <span class="sal sal-in">[in]</span> | DWORD | ReplyBuffer size (bytes) |
| Timeout | <span class="sal sal-in">[in]</span> | DWORD | How long to wait for the reply (milliseconds) |

## Values

**[Reply Status (IP_*) values and ICMP_ECHO_REPLY fields Values →](/gwapi/en/api/icmpsendecho/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`IcmpHandle`** — an ICMP handle. Source: `IcmpCreateFile`. Close it with `IcmpCloseHandle` when done.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **ICMP** | The protocol for network-check messages like ping |
| **TTL** | The limit on how many routers a packet may cross — when it runs out the packet is dropped |
| **Round-trip time** | The total time for a packet to go and come back |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

Returns the number of replies received (usually 1). On failure `0` + `GetLastError()`, with details in the `Status` inside `ReplyBuffer`.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "ws2_32.lib")

HANDLE icmp = IcmpCreateFile();
char data[] = "hello";
char reply[sizeof(ICMP_ECHO_REPLY) + sizeof(data) + 8];
DWORD n = IcmpSendEcho(icmp, inet_addr("8.8.8.8"),
    data, sizeof(data), NULL, reply, sizeof(reply), 1000);
if (n) {
    ICMP_ECHO_REPLY *r = (ICMP_ECHO_REPLY*)reply;
    printf("reply in %lu ms, status %lu\n",
           r->RoundTripTime, r->Status);
}
IcmpCloseHandle(icmp);
```

## Malicious usage

**Attacker view** — **The ping sweep at the base of Network Service Discovery (T1046).** Pinging a whole IP range one by one to build a list of live machines is seen before lateral movement.

**Defender view** — Many ICMP echoes in sequence show up in network monitoring.

Defense — Alert on ping-sweep patterns in your firewall/IDS.
