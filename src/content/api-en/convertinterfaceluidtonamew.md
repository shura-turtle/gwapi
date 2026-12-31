---
name: ConvertInterfaceLuidToNameW
dll: iphlpapi.dll
header: netioapi.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Converts an interface's LUID (an unchanging ID number) into a name like
  “Wi-Fi” or “Ethernet”. Used to turn the Luid field from
  GetAdaptersAddresses into a human-readable name.
why_use: >-
  A LUID does not change across restarts, but it means nothing to a
  person. For logs/UI you convert it to a name.
related: [GetAdaptersAddresses, GetIfTable]
pitfalls:
  - "Length is a character count (not bytes). A 256-WCHAR buffer is plenty."
  - "For the reverse use ConvertInterfaceNameToLuidW; from an index use ConvertInterfaceIndexToLuid."
  - "A bad LUID gives ERROR_NOT_FOUND (1168)."
keywords: [LUID to name, interface name, NET_LUID]
last_updated: "2026-12-31"
---

## Prototype

```c
NETIO_STATUS ConvertInterfaceLuidToNameW(
  const NET_LUID *InterfaceLuid,
  PWSTR          InterfaceName,
  SIZE_T         Length
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| InterfaceLuid | <span class="sal sal-in">[in]</span> | const NET_LUID* | Address of the LUID to convert (the `Luid` field from `GetAdaptersAddresses`) |
| InterfaceName | <span class="sal sal-out">[out]</span> | PWSTR | Buffer to receive the name |
| Length | <span class="sal sal-in">[in]</span> | SIZE_T | Buffer size (in characters) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `NO_ERROR` | `0` | Success |
| `ERROR_NOT_FOUND` | `1168` | No interface with that LUID |
| `ERROR_INVALID_PARAMETER` | `87` | Bad parameter |

## Terms

| Term | Explanation |
|---|---|
| **LUID** | Locally Unique Identifier — an interface's unchanging ID number. An index can change; a LUID does not |
| `PWSTR` | Address of a Unicode text buffer |
| `SIZE_T` | A size number — 64-bit on a 64-bit machine |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

On success `NO_ERROR` (0). On failure it returns the error code itself (`NETIO_STATUS` is just a DWORD).

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <netioapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")

/* adapter->Luid comes from GetAdaptersAddresses */
WCHAR name[256];
if (ConvertInterfaceLuidToNameW(&adapter->Luid,
        name, 256) == NO_ERROR)
    wprintf(L"interface: %s\n", name);
```
