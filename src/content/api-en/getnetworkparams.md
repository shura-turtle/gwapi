---
name: GetNetworkParams
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives the machine's basic network settings — host name, domain name, DNS
  server list, and whether routing/proxy/DNS are enabled — in a single
  FIXED_INFO structure.
why_use: >-
  Use it to quickly learn the DNS servers and the machine's host name. For
  per-adapter detail, GetAdaptersAddresses is better.
related: [GetAdaptersAddresses, GetAdaptersInfo, GetBestRoute]
pitfalls:
  - "A too-small buffer gives ERROR_BUFFER_OVERFLOW (111) with the needed size in pOutBufLen."
  - "The DNS server list is a linked list from DnsServerList via Next — as text."
  - "HostName/DomainName are char text (not Unicode)."
keywords: [DNS server list, host name, FIXED_INFO]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetNetworkParams(
  PFIXED_INFO pFixedInfo,
  PULONG      pOutBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pFixedInfo | <span class="sal sal-out">[out]</span> | PFIXED_INFO | Buffer to receive the `FIXED_INFO` answer. Can be `NULL` while asking for the size |
| pOutBufLen | <span class="sal sal-inout">[in, out]</span> | PULONG | On entry the buffer size (bytes); on return the size needed/used |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `HostName / DomainName` | `char[]` | Machine name and domain name |
| `DnsServerList` | `IP_ADDR_STRING list` | DNS server list (text, linked list) |
| `BROADCAST_NODETYPE` | `1` | NodeType — broadcast |
| `PEER_TO_PEER_NODETYPE` | `2` | NodeType — peer-to-peer |
| `MIXED_NODETYPE` | `4` | NodeType — mixed |
| `HYBRID_NODETYPE` | `8` | NodeType — hybrid (the usual one) |
| `EnableRouting / EnableProxy / EnableDns` | `UINT` | Whether routing/proxy/DNS are enabled (0/1) |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer too small — pOutBufLen holds the size needed |

## Terms

| Term | Explanation |
|---|---|
| **Host name** | The machine's name on the network |
| **DNS server** | The server that turns names into IPs |
| **Domain** | A group name for machines — seen on company networks |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

On success `ERROR_SUCCESS` (0). A too-small buffer gives `ERROR_BUFFER_OVERFLOW` (111) plus the size needed.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

ULONG size = 0;
GetNetworkParams(NULL, &size);
FIXED_INFO *info = (FIXED_INFO*)malloc(size);
if (GetNetworkParams(info, &size) == ERROR_SUCCESS) {
    printf("host %s.%s\n", info->HostName, info->DomainName);
    for (IP_ADDR_STRING *d = &info->DnsServerList; d; d = d->Next)
        printf("dns %s\n", d->IpAddress.String);
}
free(info);
```

## Malicious usage

**Attacker view** — System Network Configuration Discovery (T1016) — host/domain/DNS details reveal whether the machine is in a company domain and which DNS it uses.

**Defender view** — No dedicated event log.

Defense — Monitor the discovery chain in your EDR.
