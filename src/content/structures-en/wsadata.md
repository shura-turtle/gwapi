---
name: WSADATA
header: winsock2.h
summary: >-
  Struct WSAStartup fills with the Winsock version and info.
related: [WSAStartup, WSACleanup]
last_updated: "2026-12-31"
---

Call WSAStartup(MAKEWORD(2,2), &wsa) before using Winsock; it writes version info here.

## Definition

```c
typedef struct WSAData {
  WORD   wVersion;
  WORD   wHighVersion;
  unsigned short iMaxSockets;
  unsigned short iMaxUdpDg;
  char   *lpVendorInfo;
  char   szDescription[WSADESCRIPTION_LEN+1];   // 257
  char   szSystemStatus[WSASYS_STATUS_LEN+1];   // 129
} WSADATA;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `wVersion` | WORD | Winsock version obtained (must match what you asked) |
| `wHighVersion` | WORD | Highest version the DLL supports |
| `iMaxSockets` | unsigned short | Legacy field — ignore |
| `iMaxUdpDg` | unsigned short | Legacy field — ignore |
| `lpVendorInfo` | char* | Legacy field — ignore |
| `szDescription` | char[257] | Description string of the Winsock implementation |
| `szSystemStatus` | char[129] | System status string |

## Pitfalls

- Using sockets without WSAStartup fails with WSANOTINITIALISED (10093).
- Call WSACleanup when done — one cleanup per startup.
