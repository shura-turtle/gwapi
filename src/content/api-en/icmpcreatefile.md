---
name: IcmpCreateFile
dll: iphlpapi.dll
header: icmpapi.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Opens an ICMP handle for sending pings. You call IcmpSendEcho with this
  handle to send echo requests. For IPv6 there is Icmp6CreateFile.
why_use: >-
  This is the way to send pings without opening a raw socket (no admin
  needed) — a normal user can use it.
related: [IcmpSendEcho, GetAdaptersAddresses]
pitfalls:
  - "Close it with IcmpCloseHandle when done — not CloseHandle."
  - "On failure it returns INVALID_HANDLE_VALUE, not NULL — be careful."
  - "IPv4 only. For IPv6 ping use Icmp6CreateFile + Icmp6SendEcho2."
keywords: [ping handle, open ICMP]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE IcmpCreateFile();
```

## Parameters

No parameters.

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `(HANDLE)-1` | Value returned on failure |
| `IcmpCloseHandle` | `—` | The API that closes it |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **The returned handle** — an ICMP handle. Source: this API itself. Use it with `IcmpSendEcho` and close it with `IcmpCloseHandle`.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **ICMP** | The protocol for network-check messages like ping — unlike TCP/UDP, which carry data |
| **Echo request** | Ping's “are you there?” packet. The other side replies with an echo reply |

## Return value

On success an ICMP handle. On failure `INVALID_HANDLE_VALUE` + `GetLastError()`.

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#pragma comment(lib, "iphlpapi.lib")

HANDLE icmp = IcmpCreateFile();
if (icmp == INVALID_HANDLE_VALUE) return 1;
/* ... IcmpSendEcho(icmp, ...) ... */
IcmpCloseHandle(icmp);
```

## Malicious usage

**Attacker view** — The starting step of a ping sweep (finding machines on a network) — see it together with IcmpSendEcho. Since ping needs no admin, many normal tools use it too.

**Defender view** — Watch the pattern of outgoing ICMP traffic rather than the API itself.

Defense — Restrict unneeded ICMP in the firewall.
