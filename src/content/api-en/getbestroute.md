---
name: GetBestRoute
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives the best route for sending a packet to an address — which
  interface to use and which gateway (next hop) to send it to. Windows
  looks at the routing table and chooses for you.
why_use: >-
  On VPN/multi-homed machines, use it to learn “which network will traffic
  to this address leave through?”
related: [GetAdaptersAddresses, GetNetworkParams, IcmpSendEcho]
pitfalls:
  - "Pass 0 for dwSourceAddr and Windows picks the source."
  - "Addresses are DWORDs in network byte order — convert with inet_addr."
  - "No route gives ERROR_NETWORK_UNREACHABLE (1231)."
  - "IPv4 only. For IPv6 use GetBestRoute2."
keywords: [best route, next hop, choose gateway]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetBestRoute(
  DWORD             dwDestAddr,
  DWORD             dwSourceAddr,
  PMIB_IPFORWARDROW pBestRoute
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDestAddr | <span class="sal sal-in">[in]</span> | DWORD | Destination IPv4 address (network byte order) |
| dwSourceAddr | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | DWORD | Source address. `0` to let Windows choose |
| pBestRoute | <span class="sal sal-out">[out]</span> | PMIB_IPFORWARDROW | Where the `MIB_IPFORWARDROW` route answer is written |

## Values

**[MIB_IPFORWARDROW fields, dwForwardType and dwForwardProto values Values →](/gwapi/en/api/getbestroute/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Route** | The rule for which path a packet takes |
| **Next hop** | The next machine the packet goes to first — usually the router |
| **Metric** | A route's cost number — Windows picks the lowest |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

On success `ERROR_SUCCESS` (0) with the route in `pBestRoute`. On failure it returns the error code itself (not via `GetLastError`).

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "ws2_32.lib")

MIB_IPFORWARDROW route;
DWORD rc = GetBestRoute(inet_addr("8.8.8.8"), 0, &route);
if (rc == ERROR_SUCCESS) {
    struct in_addr gw;
    gw.s_addr = route.dwForwardNextHop;
    printf("via %s on interface %lu\n",
           inet_ntoa(gw), route.dwForwardIfIndex);
}
```

## Malicious usage

**Attacker view** — Network configuration discovery (T1016) — malware may check which gateway/interface traffic to its C2 server would leave through. Low risk by itself.

**Defender view** — No dedicated event log.

Defense — Monitor the discovery chain in your EDR.
