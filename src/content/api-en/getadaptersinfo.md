---
name: GetAdaptersInfo
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives each network adapter's IPv4 details — IP address, gateway, DHCP
  server, MAC address — as a linked list. It is the old way and has no
  IPv6 — for new code use GetAdaptersAddresses.
why_use: >-
  Found in older programs that need the machine's IPv4 address and gateway
  quickly.
related: [GetAdaptersAddresses, GetNetworkParams, GetBestRoute]
pitfalls:
  - "The buffer size cannot be known in advance — call first with pOutBufLen set to 0 and you get ERROR_BUFFER_OVERFLOW (111) plus the size needed. malloc that size and call again."
  - "IPv4 only. For IPv6 use GetAdaptersAddresses."
  - "IP addresses come back as text (IpAddress.String) — convert with inet_pton if you need numbers."
  - "Adapters form a linked list joined by Next pointers — the last Next is NULL."
keywords: [adapter list, IPv4 address, gateway, MAC address]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetAdaptersInfo(
  PIP_ADAPTER_INFO pAdapterInfo,
  PULONG           pOutBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pAdapterInfo | <span class="sal sal-out">[out]</span> | PIP_ADAPTER_INFO | Buffer to receive the adapter list. Can be `NULL` while asking for the size |
| pOutBufLen | <span class="sal sal-inout">[in, out]</span> | PULONG | On entry the buffer size (bytes); on return the size needed/used |

## Values

**[IP_ADAPTER_INFO fields and Type (MIB_IF_TYPE) values Values →](/gwapi/en/api/getadaptersinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Adapter** | The hardware that connects to the network — Ethernet card, Wi-Fi, VPN virtual adapter, and so on |
| **MAC address** | Each adapter's own address (for example AA-BB-CC-DD-EE-FF) |
| **Gateway** | The door out of your network — usually the router's IP |
| **Linked list** | A list where each item points to the next with a pointer |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

On success `ERROR_SUCCESS` (0). If the buffer is too small, `ERROR_BUFFER_OVERFLOW` (111) with the needed byte size in `*pOutBufLen` — that is not a real error, it is how you ask for the size.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetAdaptersInfo(NULL, &size);          /* ask the size */
IP_ADAPTER_INFO *list = (IP_ADAPTER_INFO*)malloc(size);
if (GetAdaptersInfo(list, &size) == ERROR_SUCCESS) {
    for (IP_ADAPTER_INFO *a = list; a; a = a->Next)
        printf("%s  %s  gw %s\n", a->Description,
               a->IpAddressList.IpAddress.String,
               a->GatewayList.IpAddress.String);
}
free(list);
```

## Malicious usage

**Attacker view** — **Technique — System Network Configuration Discovery (MITRE ATT&CK T1016).** Malware collects the machine's IP/MAC/gateway to fingerprint it, check for a VM/sandbox, and learn where it sits in the network.

**Defender view** — No dedicated event log. Watch for batches of discovery APIs in your EDR.

Defense — Monitor the discovery stage with EDR behavior rules.
