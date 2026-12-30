---
name: freeaddrinfo
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Frees the address list returned by getaddrinfo.
why_use: >-
  Every getaddrinfo call needs a matching freeaddrinfo call. Not freeing it is a memory leak.
related: [getaddrinfo]
pitfalls:
  - "Don't free it with free() — Winsock built the list, so it must be freed with its own function."
keywords: [freeaddrinfo, free memory]
last_updated: "2026-12-30"
---

## Prototype

```c
void freeaddrinfo(
  PADDRINFOA pAddrInfo
);
```

## Values

**[hints.ai_flags (AI_*), hints.ai_family / ai_socktype / ai_protocol, result error code Values →](/gwapi/en/api/freeaddrinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PADDRINFOA` | Address of an addrinfo struct — filled in by getaddrinfo, freed with freeaddrinfo |

## Return value

None (void).

## Example

```c
freeaddrinfo(res);
res = NULL;
```

