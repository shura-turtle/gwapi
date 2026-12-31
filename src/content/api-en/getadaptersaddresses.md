---
name: GetAdaptersAddresses
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  The modern way to get every adapter's addresses — IPv4 and IPv6, DNS
  servers, gateways, MAC, link speed — as a linked list. The replacement
  for GetAdaptersInfo.
why_use: >-
  Use this when you need all of the machine's IP addresses plus
  DNS/gateway details. Most of what ipconfig shows comes from this API.
related: [GetAdaptersInfo, GetNetworkParams, ConvertInterfaceLuidToNameW, GetIfTable]
pitfalls:
  - "The buffer size cannot be known in advance — call with SizePointer set to 0 and you get ERROR_BUFFER_OVERFLOW (111) plus the size needed. Adapters can change, so call in a loop."
  - "AF_UNSPEC for Family gives IPv4+IPv6, AF_INET only IPv4, AF_INET6 only IPv6."
  - "Flags let you skip details you do not need — for example GAA_FLAG_SKIP_DNS_SERVER. If you want gateways you must add GAA_FLAG_INCLUDE_GATEWAYS."
  - "Addresses come back as sockaddr — use inet_ntop to turn them into text."
keywords: [adapter addresses, IPv6 address, DNS server, GAA_FLAG]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetAdaptersAddresses(
  ULONG                 Family,
  ULONG                 Flags,
  PVOID                 Reserved,
  PIP_ADAPTER_ADDRESSES AdapterAddresses,
  PULONG                SizePointer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Family | <span class="sal sal-in">[in]</span> | ULONG | Which address family you want — `AF_UNSPEC`/`AF_INET`/`AF_INET6` |
| Flags | <span class="sal sal-in">[in]</span> | ULONG | `GAA_FLAG_*` values for what to include/skip — see Values |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | PVOID | Always pass `NULL` |
| AdapterAddresses | <span class="sal sal-out">[out]</span> | PIP_ADAPTER_ADDRESSES | Buffer to receive the adapter list. Can be `NULL` while asking for the size |
| SizePointer | <span class="sal sal-inout">[in, out]</span> | PULONG | On entry the buffer size (bytes); on return the size needed/used |

## Values

**[Family, Flags (GAA_FLAG_*) and IP_ADAPTER_ADDRESSES fields Values →](/gwapi/en/api/getadaptersaddresses/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Adapter** | The hardware that connects to the network — Ethernet card, Wi-Fi, VPN virtual adapter, and so on |
| **Unicast** | The normal IP address that belongs to your machine alone |
| **DNS server** | The server that turns names into IPs |
| `sockaddr` | Structure holding IP + port. Use `inet_ntop` to make text |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

On success `ERROR_SUCCESS` (0). A too-small buffer gives `ERROR_BUFFER_OVERFLOW` (111) plus the size needed. No addresses gives `ERROR_NO_DATA` (232).

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetAdaptersAddresses(AF_UNSPEC, GAA_FLAG_INCLUDE_GATEWAYS,
                     NULL, NULL, &size);
IP_ADAPTER_ADDRESSES *list =
    (IP_ADAPTER_ADDRESSES*)malloc(size);
if (GetAdaptersAddresses(AF_UNSPEC, GAA_FLAG_INCLUDE_GATEWAYS,
        NULL, list, &size) == ERROR_SUCCESS) {
    for (IP_ADAPTER_ADDRESSES *a = list; a; a = a->Next)
        wprintf(L"%s  mtu %lu  type %lu\n",
                a->FriendlyName, a->Mtu, a->IfType);
}
free(list);
```

## Malicious usage

**Attacker view** — **Technique — System Network Configuration Discovery (T1016).** Because it returns IP/MAC/DNS/gateway all at once, it is common in malware machine fingerprinting and sandbox checks. A MAC prefix can reveal the VM vendor.

**Defender view** — No dedicated event log. Watch for batches of discovery APIs in your EDR.

Defense — Monitor the discovery chain with EDR behavior rules.
