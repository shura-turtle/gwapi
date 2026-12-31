---
name: GetUdpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives the list of all IPv4 UDP endpoints — local IP and port — as a
  table. UDP has no connections, so there is no remote address. For PIDs
  use GetExtendedUdpTable.
why_use: >-
  Used to check which ports UDP services such as DNS (53) and DHCP (67/68)
  are waiting on.
related: [GetTcpTable, GetExtendedTcpTable]
pitfalls:
  - "IPv4 only. For IPv6/PIDs use GetExtendedUdpTable."
  - "The port is in network byte order — convert with ntohs((WORD)dwLocalPort)."
  - "A too-small buffer gives ERROR_INSUFFICIENT_BUFFER (122) plus the size needed."
keywords: [UDP port list, UDP endpoints]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetUdpTable(
  PMIB_UDPTABLE pUdpTable,
  PDWORD        pdwSize,
  BOOL          bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pUdpTable | <span class="sal sal-out">[out]</span> | PMIB_UDPTABLE | Buffer to receive the table. Can be `NULL` while asking for the size |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | On entry the buffer size (bytes); on return the size needed/used |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` sorts by local IP/port |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries` | `DWORD` | At the top of the table — number of endpoints |
| `dwLocalAddr` | `DWORD` | Local IPv4 address |
| `dwLocalPort` | `DWORD` | Local port — convert with ntohs |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer too small — pdwSize holds the size needed |

## Terms

| Term | Explanation |
|---|---|
| **UDP** | Sending packets without building a connection — used by DNS, video calls, and games. Fast, but delivery is not guaranteed |
| **Endpoint** | An IP + port pair — where a program waits on the network |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

On success `ERROR_SUCCESS` (0). A too-small buffer gives `ERROR_INSUFFICIENT_BUFFER` (122) plus the size needed.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "iphlpapi.lib")

DWORD size = 0;
GetUdpTable(NULL, &size, TRUE);
MIB_UDPTABLE *table = (MIB_UDPTABLE*)malloc(size);
if (GetUdpTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++)
        printf("udp port %u\n",
               ntohs((WORD)table->table[i].dwLocalPort));
}
free(table);
```

## Malicious usage

**Attacker view** — The UDP side of Network Connections Discovery (T1049) — open UDP ports hint at DNS/DHCP/VPN services.

**Defender view** — No dedicated event log.

Defense — Turn off UDP services you do not need.
