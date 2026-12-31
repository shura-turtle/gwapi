---
name: NotifyAddrChange
dll: iphlpapi.dll
header: iphlpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Registers to be notified when an IP address changes — an adapter
  connecting/disconnecting or a new DHCP address signals your event. IPv4
  only.
why_use: >-
  Programs that need to re-read their address list when the network
  changes (browsers, VPN clients) wait on this event instead of polling.
related: [GetAdaptersAddresses, CreateEventW, GetOverlappedResult, WaitForSingleObject]
pitfalls:
  - "With an overlapped structure it returns ERROR_IO_PENDING (997) at once — that is success, not an error. You wait for the event to signal."
  - "Passing NULL for overlapped blocks the thread until an address changes."
  - "After one signal, call NotifyAddrChange again if you want the next change."
  - "To stop waiting, cancel with CancelIPChangeNotify(&overlapped). Do not CloseHandle the returned handle."
  - "IPv4 only — for IPv6 use NotifyUnicastIpAddressChange (Vista+)."
keywords: [IP change notification, network change event]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD NotifyAddrChange(
  PHANDLE      Handle,
  LPOVERLAPPED overlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-out">[out]</span> | PHANDLE | Where a handle is written — for use with `GetOverlappedResult` |
| overlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | `OVERLAPPED` structure holding your event. `NULL` means the blocking form |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_IO_PENDING` | `997` | Registered, waiting for a change — the success answer |
| `NO_ERROR` | `0` | In the blocking form, an address has changed |
| `ERROR_NOT_SUPPORTED` | `50` | Not supported on this system |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`*Handle`** — use the returned handle only with `GetOverlappedResult`; do not `CloseHandle` it. Cancel with `CancelIPChangeNotify`.
- **`overlapped.hEvent`** — an event handle you created yourself with `CreateEventW`. It signals when an address changes. Close it with `CloseHandle` when done.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **Overlapped** | Doing work in the background and signalling an event when done — the thread does not have to block |
| **Event** | A waitable object with just two states: signalled or not |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

In the overlapped form, `ERROR_IO_PENDING` (997) means registered — wait for the event to signal. In the blocking form it returns `NO_ERROR` (0) only after an address changes.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")

HANDLE handle = NULL;
OVERLAPPED ov = {0};
ov.hEvent = CreateEventW(NULL, FALSE, FALSE, NULL);
DWORD rc = NotifyAddrChange(&handle, &ov);
if (rc == ERROR_IO_PENDING) {
    WaitForSingleObject(ov.hEvent, INFINITE);
    printf("an IP address changed\n");
    /* call NotifyAddrChange again for the next change */
}
CloseHandle(ov.hEvent);
```

## Malicious usage

**Attacker view** — Malware can wait for a network change (a VPN connecting, joining the company network) and use it as a trigger to contact C2 or act. By itself it is an API many normal programs use.

**Defender view** — No dedicated event log.

Defense — Watch for unusual connections appearing right after a network change.
