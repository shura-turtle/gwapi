---
name: ADDRINFOW
header: ws2tcpip.h
summary: >-
  One node of the resolved address list — returned by GetAddrInfoW.
related: [GetAddrInfoW, FreeAddrInfoW, connect, bind]
last_updated: "2026-12-31"
---

It is a linked list — walk ai_next and try each address until connect succeeds. Free it with FreeAddrInfoW.

## Definition

```c
typedef struct addrinfoW {
  int              ai_flags;
  int              ai_family;    // AF_INET / AF_INET6
  int              ai_socktype;  // SOCK_STREAM / SOCK_DGRAM
  int              ai_protocol;
  size_t           ai_addrlen;
  PWSTR            ai_canonname;
  struct sockaddr *ai_addr;
  struct addrinfoW *ai_next;
} ADDRINFOW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `ai_family` | int | AF_INET (IPv4) / AF_INET6 (IPv6) |
| `ai_socktype / ai_protocol` | int | SOCK_STREAM + IPPROTO_TCP, etc. |
| `ai_addr / ai_addrlen` | sockaddr* / size_t | Address you can pass straight to connect/bind |
| `ai_next` | ADDRINFOW* | Next node — NULL at the end |

## Pitfalls

- As hints, fill only ai_family/ai_socktype and zero the rest.
- With AI_PASSIVE you get a local address suitable for bind.
