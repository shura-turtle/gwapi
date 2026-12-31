---
name: getaddrinfo
dll: ws2_32.dll
header: ws2tcpip.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Converts a hostname (for example example.com) into an IP address. It handles both IPv4 and IPv6, so it is safer than filling in a sockaddr yourself.
why_use: >-
  Used to connect by domain name, or to prepare an address for a server. In modern code it is preferred over inet_pton.
related: [freeaddrinfo, connect, bind]
pitfalls:
  - "Free the resulting list with freeaddrinfo() — don't use free()."
  - "The error is the return code itself, not WSAGetLastError. gai_strerror can turn it into text."
keywords: [getaddrinfo, dns, hostname, ip convert]
last_updated: "2026-12-30"
---

## Prototype

```c
int getaddrinfo(
  const char     *nodename,
  const char     *servname,
  const ADDRINFOA *hints,
  PADDRINFOA     *res
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nodename | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const char* | Hostname or IP text. For a server, `NULL` + `AI_PASSIVE` |
| servname | <span class="sal sal-in">[in]</span> | const char* | Port number as text (`"8080"`) or a service name (`"http"`) |
| hints | <span class="sal sal-in">[in]</span> | ADDRINFOA* | The form you want — family, socktype, etc. |
| res | <span class="sal sal-out">[out]</span> | PADDRINFOA* | Place where the result list is returned |

## Values

**[hints.ai_flags (AI_*), hints.ai_family / ai_socktype / ai_protocol, result error code Values →](/gwapi/en/api/getaddrinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PADDRINFOA` | Address of an addrinfo struct — filled in by getaddrinfo, freed with freeaddrinfo |
| `int` | 32-bit integer (can be negative) |
| `addrinfo` | Address-information struct — filled in by getaddrinfo, freed with freeaddrinfo |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

`0` on success; on failure, the error code itself is returned.

## Example

```c
addrinfo hints = {}, *res = NULL;
hints.ai_family = AF_UNSPEC;      /* both IPv4/IPv6 */
hints.ai_socktype = SOCK_STREAM;
int r = getaddrinfo("example.com", "80", &hints, &res);
if (r != 0) { printf("fail: %d\n", r); return 1; }
/* connect with res->ai_addr */
freeaddrinfo(res);
```



## Malicious usage

**Attacker view** — **Technique — C2 domain resolution (MITRE ATT&CK T1071.004 DNS, T1568 Dynamic Resolution).** Because `getaddrinfo` converts a domain name into an IP address, malware has to call it every time it is about to connect to a C2 server. Malware using DGA generates hundreds of random domains and tries resolving them one by one — the attacker registers only one of them for real, so the rest fail and only one succeeds. DNS itself can also be used as a channel for stealing data (DNS tunneling, T1048.003).

**Defender view** — In Sysmon Event ID 22 (DNSQuery), many random-looking domains, repeated NXDOMAINs, and long subdomains are signs of DGA / tunneling. Also watch for abnormal query volume in DNS server logs.

Defense — force DNS through your own resolver only, and enable DNS filtering with DGA detection.
