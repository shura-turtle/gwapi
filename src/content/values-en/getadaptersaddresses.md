---
title: "GetAdaptersAddresses Values"
api: "GetAdaptersAddresses"
slug_ref: "getadaptersaddresses"
---

All the values used on this page are collected here — no need to look elsewhere.

## Family

| Name | Hex | Meaning |
|---|---|---|
| `AF_UNSPEC` | `0` | IPv4 + IPv6, everything |
| `AF_INET` | `2` | IPv4 only |
| `AF_INET6` | `23` | IPv6 only |

## Flags — GAA_FLAG_* (can be combined)

| Name | Hex | Meaning |
|---|---|---|
| `GAA_FLAG_SKIP_UNICAST` | `0x0001` | Skip unicast addresses |
| `GAA_FLAG_SKIP_ANYCAST` | `0x0002` | Skip anycast addresses |
| `GAA_FLAG_SKIP_MULTICAST` | `0x0004` | Skip multicast addresses |
| `GAA_FLAG_SKIP_DNS_SERVER` | `0x0008` | Skip DNS servers |
| `GAA_FLAG_INCLUDE_PREFIX` | `0x0010` | Include prefix (subnet) information |
| `GAA_FLAG_SKIP_FRIENDLY_NAME` | `0x0020` | Skip the friendly name |
| `GAA_FLAG_INCLUDE_WINS_INFO` | `0x0040` | Include WINS server information |
| `GAA_FLAG_INCLUDE_GATEWAYS` | `0x0080` | Include gateway addresses — without it you get none |
| `GAA_FLAG_INCLUDE_ALL_INTERFACES` | `0x0100` | Include disabled interfaces too |
| `GAA_FLAG_INCLUDE_ALL_COMPARTMENTS` | `0x0200` | Include all compartments |
| `GAA_FLAG_INCLUDE_TUNNEL_BINDINGORDER` | `0x0400` | Include tunnel binding order |

## Key IP_ADAPTER_ADDRESSES fields

| Name | Hex | Meaning |
|---|---|---|
| `Next` | `pointer` | Next adapter, NULL at the end |
| `AdapterName` | `char*` | Adapter GUID name |
| `FirstUnicastAddress` | `list` | Your IP addresses (sockaddr) |
| `FirstDnsServerAddress` | `list` | DNS server addresses |
| `FirstGatewayAddress` | `list` | Gateway addresses (only with the flag) |
| `DnsSuffix / Description / FriendlyName` | `PWCHAR` | DNS suffix, description, name like “Wi-Fi” |
| `PhysicalAddress / PhysicalAddressLength` | `BYTE[] / DWORD` | MAC address and length |
| `Mtu` | `DWORD` | Largest packet size |
| `IfType` | `DWORD` | Adapter type (6=Ethernet, 71=Wi-Fi, 24=loopback) |
| `OperStatus` | `IF_OPER_STATUS` | State — 1=Up, 2=Down, 6=NotPresent |
| `TransmitLinkSpeed / ReceiveLinkSpeed` | `ULONG64` | Send/receive speed (bits per second) |
| `Luid` | `NET_LUID` | The interface LUID — used with ConvertInterfaceLuidToNameW |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer too small — SizePointer holds the size needed |
| `ERROR_NO_DATA` | `232` | No addresses for the requested family |
