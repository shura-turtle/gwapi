---
title: "GetIfTable Values"
api: "GetIfTable"
slug_ref: "getiftable"
---

All the values used on this page are collected here — no need to look elsewhere.

## Key MIB_IFROW fields

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Number of interfaces |
| `dwIndex` | `DWORD` | Interface index number |
| `wszName` | `WCHAR[]` | Interface name |
| `dwType` | `DWORD` | Type — see below |
| `dwMtu` | `DWORD` | Largest packet size |
| `dwSpeed` | `DWORD` | Speed (bits per second) |
| `bPhysAddr / dwPhysAddrLen` | `BYTE[] / DWORD` | MAC address and length |
| `dwAdminStatus` | `DWORD` | Whether an admin enabled it — 1=Up, 2=Down |
| `dwOperStatus` | `DWORD` | Actual state — see below |
| `dwInOctets / dwOutOctets` | `DWORD` | Total bytes received/sent |
| `dwInErrors / dwOutErrors` | `DWORD` | Receive/send error counts |
| `dwInDiscards / dwOutDiscards` | `DWORD` | Discarded packet counts |

## dwType and dwOperStatus

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IF_TYPE_ETHERNET` | `6` | Ethernet (wired) |
| `IF_TYPE_IEEE80211` | `71` | Wi-Fi |
| `MIB_IF_TYPE_LOOPBACK` | `24` | Loopback |
| `MIB_IF_TYPE_PPP` | `23` | PPP |
| `IF_OPER_STATUS_NON_OPERATIONAL` | `0` | Not operational |
| `IF_OPER_STATUS_UNREACHABLE` | `1` | Unreachable |
| `IF_OPER_STATUS_DISCONNECTED` | `2` | Disconnected |
| `IF_OPER_STATUS_CONNECTING` | `3` | Connecting |
| `IF_OPER_STATUS_CONNECTED` | `4` | Connected |
| `IF_OPER_STATUS_OPERATIONAL` | `5` | Operational — the normal good state |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer too small — pdwSize holds the size needed |
