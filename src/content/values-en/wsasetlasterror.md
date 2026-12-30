---
title: "WSASetLastError Values"
api: "WSASetLastError"
slug_ref: "wsasetlasterror"
---

All the values used on this page are collected here — no need to look elsewhere.

## WSA error codes (complete)

| Name | Hex | Meaning |
|---|---|---|
| `WSAEINTR` | `0x2714` (10004) | Blocking call was interrupted |
| `WSAEACCES` | `0x271D` (10013) | Not allowed (broadcast, etc.) |
| `WSAEFAULT` | `0x271E` (10014) | Bad pointer/address |
| `WSAEINVAL` | `0x2726` (10022) | Bad parameter |
| `WSAEMFILE` | `0x2728` (10024) | Too many sockets open |
| `WSAEWOULDBLOCK` | `0x2733` (10035) | Non-blocking socket — not ready right now, try again later |
| `WSAEINPROGRESS` | `0x2734` (10036) | A blocking operation is in progress |
| `WSAEALREADY` | `0x2735` (10037) | A non-blocking operation is already in progress |
| `WSAENOTSOCK` | `0x2736` (10038) | Not a socket |
| `WSAEDESTADDRREQ` | `0x2737` (10039) | Destination address required |
| `WSAEMSGSIZE` | `0x2738` (10040) | Message too large |
| `WSAEPROTOTYPE` | `0x2739` (10041) | Wrong protocol type |
| `WSAENOPROTOOPT` | `0x273A` (10042) | Bad protocol option |
| `WSAEPROTONOSUPPORT` | `0x273B` (10043) | Protocol not supported |
| `WSAESOCKTNOSUPPORT` | `0x273C` (10044) | Socket type not supported |
| `WSAEOPNOTSUPP` | `0x273D` (10045) | This operation is not supported |
| `WSAEPFNOSUPPORT` | `0x273E` (10046) | Protocol family not supported |
| `WSAEAFNOSUPPORT` | `0x273F` (10047) | Address family not supported |
| `WSAEADDRINUSE` | `0x2740` (10048) | Address/port already in use — the most common bind failure |
| `WSAEADDRNOTAVAIL` | `0x2741` (10049) | Address not available (an IP not on your machine) |
| `WSAENETDOWN` | `0x2742` (10050) | Network is down |
| `WSAENETUNREACH` | `0x2743` (10051) | Network unreachable |
| `WSAENETRESET` | `0x2744` (10052) | Network was reset |
| `WSAECONNABORTED` | `0x2745` (10053) | Connection aborted (software) |
| `WSAECONNRESET` | `0x2746` (10054) | The other side forcibly closed it (reset) |
| `WSAENOBUFS` | `0x2747` (10055) | No buffer space left |
| `WSAEISCONN` | `0x2748` (10056) | Already connected |
| `WSAENOTCONN` | `0x2749` (10057) | Not connected yet |
| `WSAESHUTDOWN` | `0x274A` (10058) | Tried to use a socket that has been shut down |
| `WSAETOOMANYREFS` | `0x274B` (10059) | Too many references |
| `WSAETIMEDOUT` | `0x274C` (10060) | Timed out (the other side didn't answer) |
| `WSAECONNREFUSED` | `0x274D` (10061) | The other side refused — nobody is listening on that port |
| `WSAELOOP` | `0x274E` (10062) | Link loop |
| `WSAENAMETOOLONG` | `0x274F` (10063) | Name too long |
| `WSAEHOSTDOWN` | `0x2750` (10064) | Host is down |
| `WSAEHOSTUNREACH` | `0x2751` (10065) | Host unreachable |
| `WSAENOTEMPTY` | `0x2752` (10066) | Folder not empty |
| `WSAEPROCLIM` | `0x2753` (10067) | Process limit reached |
| `WSAEUSERS` | `0x2754` (10068) | User quota exceeded |
| `WSAEDQUOT` | `0x2755` (10069) | Disk quota exceeded |
| `WSAESTALE` | `0x2756` (10070) | Stale file handle |
| `WSAEREMOTE` | `0x2757` (10071) | It is on a remote machine |
| `WSASYSNOTREADY` | `0x276B` (10091) | Network subsystem not ready yet |
| `WSAVERNOTSUPPORTED` | `0x276C` (10092) | Winsock version not supported |
| `WSANOTINITIALISED` | `0x276D` (10093) | WSAStartup not called yet |
| `WSAEDISCON` | `0x2775` (10101) | Connection disconnected |
| `WSAENOMORE` | `0x2776` (10102) | No more |
| `WSAECANCELLED` | `0x2777` (10103) | Cancelled |
| `WSAEINVALIDPROCTABLE` | `0x2778` (10104) | Invalid procedure table |
| `WSAEINVALIDPROVIDER` | `0x2779` (10105) | Invalid provider |
| `WSAEPROVIDERFAILEDINIT` | `0x277A` (10106) | Provider failed to start |
| `WSASYSCALLFAILURE` | `0x277B` (10107) | System call failed |
| `WSASERVICE_NOT_FOUND` | `0x277C` (10108) | Service not found |
| `WSATYPE_NOT_FOUND` | `0x277D` (10109) | Type not found |
| `WSA_E_NO_MORE` | `0x277E` (10110) | No more |
| `WSA_E_CANCELLED` | `0x277F` (10111) | Cancelled |
| `WSAEREFUSED` | `0x2780` (10112) | Refused |
| `WSAHOST_NOT_FOUND` | `0x2AF9` (11001) | Host name not found (DNS) |
| `WSATRY_AGAIN` | `0x2AFA` (11002) | DNS temporarily down — try again |
| `WSANO_RECOVERY` | `0x2AFB` (11003) | DNS cannot recover |
| `WSANO_DATA` | `0x2AFC` (11004) | The name exists, but there is no data |
