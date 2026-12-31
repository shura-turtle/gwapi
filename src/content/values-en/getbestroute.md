---
title: "GetBestRoute Values"
api: "GetBestRoute"
slug_ref: "getbestroute"
---

All the values used on this page are collected here — no need to look elsewhere.

## Key MIB_IPFORWARDROW fields

| Name | Hex | Meaning |
|---|---|---|
| `dwForwardDest` | `DWORD` | Destination network address |
| `dwForwardMask` | `DWORD` | Subnet mask |
| `dwForwardNextHop` | `DWORD` | Next-hop gateway IP — the key answer |
| `dwForwardIfIndex` | `DWORD` | Interface index to use |
| `dwForwardType` | `DWORD` | Route type — see below |
| `dwForwardProto` | `DWORD` | Who put the route there — see below |
| `dwForwardAge` | `DWORD` | Route age (seconds) |
| `dwForwardMetric1` | `DWORD` | Route cost — lower is better |

## dwForwardType and dwForwardProto

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IPROUTE_TYPE_OTHER` | `1` | Other type |
| `MIB_IPROUTE_TYPE_INVALID` | `2` | Invalid route |
| `MIB_IPROUTE_TYPE_DIRECT` | `3` | Directly reachable — no gateway needed |
| `MIB_IPROUTE_TYPE_INDIRECT` | `4` | Goes through a gateway |
| `MIB_IPPROTO_LOCAL` | `2` | Route from a local interface |
| `MIB_IPPROTO_NETMGMT` | `3` | Static route (added by a person) |
| `MIB_IPPROTO_ICMP` | `4` | Learned from an ICMP redirect |
| `MIB_IPPROTO_RIP` | `8` | Learned from RIP |
| `MIB_IPPROTO_OSPF` | `13` | Learned from OSPF |
| `MIB_IPPROTO_BGP` | `14` | Learned from BGP |
| `MIB_IPPROTO_NT_AUTOSTATIC` | `10002` | Added automatically by Windows |
| `MIB_IPPROTO_NT_STATIC` | `10006` | Windows static route |
| `ERROR_NETWORK_UNREACHABLE` | `1231` | No route |
