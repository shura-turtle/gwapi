---
name: GetTcpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives the list of all IPv4 TCP connections — local/remote IP and port,
  and state — as a table. The same information netstat shows. No PID
  included — for that use GetExtendedTcpTable.
why_use: >-
  Used by tools that check which ports are open and which machines are
  connected.
related: [GetExtendedTcpTable, GetUdpTable, GetIfTable]
pitfalls:
  - "IPv4 only. For IPv6 call GetExtendedTcpTable with AF_INET6."
  - "Ports are in network byte order in the low 2 bytes of the DWORD — convert with ntohs((WORD)dwLocalPort)."
  - "A too-small buffer gives ERROR_INSUFFICIENT_BUFFER (122) plus the size needed."
  - "No PID, so you cannot tell which process owns a connection."
keywords: [TCP connection list, netstat, open ports]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetTcpTable(
  PMIB_TCPTABLE pTcpTable,
  PDWORD        pdwSize,
  BOOL          bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pTcpTable | <span class="sal sal-out">[out]</span> | PMIB_TCPTABLE | Buffer to receive the table. Can be `NULL` while asking for the size |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | On entry the buffer size (bytes); on return the size needed/used |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` sorts by local IP/port |

## Values

**[All dwState (MIB_TCP_STATE_*) values and MIB_TCPROW fields Values →](/gwapi/en/api/gettcptable/values/)**

## Terms

| Term | Explanation |
|---|---|
| **TCP** | The reliable connection type — used by web, email, and most things |
| **Port** | The number that separates programs on one machine (for example 443 = HTTPS) |
| **Network byte order** | The byte order used on the network (big-endian) — may differ from your CPU's, so convert with ntohs/ntohl |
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
GetTcpTable(NULL, &size, TRUE);
MIB_TCPTABLE *table = (MIB_TCPTABLE*)malloc(size);
if (GetTcpTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_TCPROW *r = &table->table[i];
        printf("state %lu local port %u\n", r->dwState,
               ntohs((WORD)r->dwLocalPort));
    }
}
free(table);
```

## Malicious usage

**Attacker view** — **Technique — Network Connections Discovery (MITRE ATT&CK T1049).** Malware checks open ports and connected machines to see whether security tools are present or a C2 connection stands out — effectively running netstat from inside a program.

**Defender view** — No dedicated event log. Treat it as a discovery step in your EDR.

Defense — Close unneeded listening ports and monitor the discovery chain.
