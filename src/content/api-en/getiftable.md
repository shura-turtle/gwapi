---
name: GetIfTable
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gives each interface's details and counters — type, speed, bytes
  sent/received, error counts — as a table.
why_use: >-
  Network speed tools (like Task Manager's network graph) read these
  counters repeatedly and compute speed from the difference.
related: [GetAdaptersAddresses, GetAdaptersInfo, GetTcpTable]
pitfalls:
  - "A too-small buffer gives ERROR_INSUFFICIENT_BUFFER (122) with the needed size in pdwSize — call again with that size. Note this differs from GetAdaptersInfo's 111."
  - "Counters are totals — for speed, read twice and divide the difference by the time."
  - "dwSpeed is bits per second. For 64-bit counters use GetIfTable2 (Vista+) — dwInOctets is 32-bit and can wrap around."
keywords: [interface counters, network speed, MIB_IFROW]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetIfTable(
  PMIB_IFTABLE pIfTable,
  PULONG       pdwSize,
  BOOL         bOrder
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pIfTable | <span class="sal sal-out">[out]</span> | PMIB_IFTABLE | Buffer to receive the table. Can be `NULL` while asking for the size |
| pdwSize | <span class="sal sal-inout">[in, out]</span> | PULONG | On entry the buffer size (bytes); on return the size needed/used |
| bOrder | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` sorts by interface index |

## Values

**[MIB_IFROW fields, dwType and dwOperStatus values Values →](/gwapi/en/api/getiftable/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Interface** | One network connection path — an adapter is usually one interface |
| **Counter** | A running total. To get speed you read it twice and subtract |
| **MTU** | The largest a packet can be (usually 1500 bytes) |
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

ULONG size = 0;
GetIfTable(NULL, &size, TRUE);
MIB_IFTABLE *table = (MIB_IFTABLE*)malloc(size);
if (GetIfTable(table, &size, TRUE) == ERROR_SUCCESS) {
    for (DWORD i = 0; i < table->dwNumEntries; i++) {
        MIB_IFROW *r = &table->table[i];
        printf("if %lu type %lu in %lu out %lu\n",
               r->dwIndex, r->dwType, r->dwInOctets, r->dwOutOctets);
    }
}
free(table);
```

## Malicious usage

**Attacker view** — Part of network configuration discovery (T1016) — interface types and traffic volumes hint at what kind of network the machine is on. Low risk by itself.

**Defender view** — No dedicated event log.

Defense — Watch for batches of discovery APIs in your EDR.
