---
name: GetExtendedTcpTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives the TCP connection list including the owning process's PID. Works
  for IPv4 and IPv6, and you can choose listening only, connections only,
  or all. This is what netstat -ano uses.
why_use: >-
  This is the main API for answering “which program opened this port?”
related: [GetTcpTable, GetUdpTable, EnumProcesses]
pitfalls:
  - "The row structure depends on the TableClass + ulAf combination — AF_INET + TCP_TABLE_OWNER_PID_ALL gives MIB_TCPROW_OWNER_PID, AF_INET6 gives MIB_TCP6ROW_OWNER_PID. Reading with the wrong one garbles everything."
  - "Ports are in network byte order — convert with ntohs((WORD)dwLocalPort)."
  - "A too-small buffer gives ERROR_INSUFFICIENT_BUFFER (122) plus the size needed. Connections change, so call in a loop."
  - "Reserved must be 0."
keywords: [port owner PID, netstat -ano, TCP_TABLE_OWNER_PID_ALL]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetExtendedTcpTable(
  PVOID           pTcpTable,
  PDWORD          pdwSize,
  BOOL            bOrder,
  ULONG           ulAf,
  TCP_TABLE_CLASS TableClass,
  ULONG           Reserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pTcpTable | <span class="sal sal-out">[out]</span> | PVOID | Buffer to receive the table. Can be `NULL` while asking for the size |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | On entry the buffer size (bytes); on return the size needed/used |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` sorts by local IP/port |
| ulAf | <span class="sal sal-in">[in]</span> | ULONG | `AF_INET` (2) = IPv4, `AF_INET6` (23) = IPv6 |
| TableClass | <span class="sal sal-in">[in]</span> | TCP_TABLE_CLASS | Which table type you want — all values are in Values |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | ULONG | Always pass `0` |

## Values

**[All TableClass (TCP_TABLE_CLASS) values, dwState and row fields Values →](/gwapi/en/api/getextendedtcptable/values/)**

## Terms

| Term | Explanation |
|---|---|
| **TCP** | The reliable connection type — used by web, email, and most things |
| **Listening** | The state where a server program waits for incoming connections |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |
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
GetExtendedTcpTable(NULL, &size, TRUE, AF_INET,
                    TCP_TABLE_OWNER_PID_ALL, 0);
MIB_TCPTABLE_OWNER_PID *table =
    (MIB_TCPTABLE_OWNER_PID*)malloc(size);
if (GetExtendedTcpTable(table, &size, TRUE, AF_INET,
        TCP_TABLE_OWNER_PID_ALL, 0) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_TCPROW_OWNER_PID *r = &table->table[i];
        printf("port %u pid %lu state %lu\n",
               ntohs((WORD)r->dwLocalPort),
               r->dwOwningPid, r->dwState);
    }
}
free(table);
```

## Malicious usage

**Attacker view** — **Technique — Network Connections Discovery (T1049).** With the PID included, malware can tell exactly which process opened which port and which server a security tool is talking to. Defenders use the same call to hunt backdoor listening ports.

**Defender view** — No dedicated event log. Look at it with Sysmon Event ID 3 (NetworkConnect).

Defense — Audit listening ports regularly and investigate unknown PID/port pairs.
