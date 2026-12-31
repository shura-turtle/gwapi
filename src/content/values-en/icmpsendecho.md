---
title: "IcmpSendEcho Values"
api: "IcmpSendEcho"
slug_ref: "icmpsendecho"
---

All the values used on this page are collected here — no need to look elsewhere.

## ICMP_ECHO_REPLY fields

| Name | Hex | Meaning |
|---|---|---|
| `Address` | `IPAddr` | IP of the machine that replied |
| `Status` | `ULONG` | Status — see IP_* below |
| `RoundTripTime` | `ULONG` | Round-trip time (milliseconds) |
| `DataSize / Data` | `USHORT / PVOID` | Returned data size and data |
| `Options.Ttl` | `UCHAR` | TTL of the reply packet |

## Status — common IP_* values

| Name | Hex | Meaning |
|---|---|---|
| `IP_SUCCESS` | `0` | Reply received |
| `IP_BUF_TOO_SMALL` | `11001` | Reply buffer too small |
| `IP_DEST_NET_UNREACHABLE` | `11002` | Network unreachable |
| `IP_DEST_HOST_UNREACHABLE` | `11003` | Host unreachable |
| `IP_DEST_PROT_UNREACHABLE` | `11004` | Protocol unreachable |
| `IP_DEST_PORT_UNREACHABLE` | `11005` | Port unreachable |
| `IP_NO_RESOURCES` | `11006` | Out of resources |
| `IP_BAD_OPTION` | `11007` | Bad option |
| `IP_HW_ERROR` | `11008` | Hardware error |
| `IP_PACKET_TOO_BIG` | `11009` | Packet too big |
| `IP_REQ_TIMED_OUT` | `11010` | No reply — timed out |
| `IP_BAD_REQ` | `11011` | Bad request |
| `IP_BAD_ROUTE` | `11012` | Bad route |
| `IP_TTL_EXPIRED_TRANSIT` | `11013` | TTL expired (traceroute uses this) |
| `IP_TTL_EXPIRED_REASSEM` | `11014` | TTL expired during reassembly |
| `IP_PARAM_PROBLEM` | `11015` | Parameter problem |
| `IP_SOURCE_QUENCH` | `11016` | Source quench |
| `IP_OPTION_TOO_BIG` | `11017` | Option too big |
| `IP_BAD_DESTINATION` | `11018` | Bad destination |
| `IP_GENERAL_FAILURE` | `11050` | General failure |
