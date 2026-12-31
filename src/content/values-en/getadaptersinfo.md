---
title: "GetAdaptersInfo Values"
api: "GetAdaptersInfo"
slug_ref: "getadaptersinfo"
---

All the values used on this page are collected here — no need to look elsewhere.

## Key IP_ADAPTER_INFO fields

| Name | Hex | Meaning |
|---|---|---|
| `Next` | `pointer` | Next adapter, NULL at the end |
| `AdapterName` | `char[]` | The adapter's GUID name |
| `Description` | `char[]` | Adapter description — for example Intel Ethernet |
| `Address / AddressLength` | `BYTE[] / UINT` | MAC address and its length |
| `Index` | `DWORD` | Interface index number |
| `Type` | `UINT` | Adapter type — see MIB_IF_TYPE below |
| `DhcpEnabled` | `UINT` | Whether DHCP is enabled |
| `IpAddressList` | `IP_ADDR_STRING list` | List of IP addresses and subnet masks (text) |
| `GatewayList` | `IP_ADDR_STRING list` | Gateway address list |
| `DhcpServer` | `IP_ADDR_STRING` | DHCP server address |
| `LeaseObtained / LeaseExpires` | `time_t` | When the DHCP lease was obtained / expires |

## Type — common MIB_IF_TYPE values

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IF_TYPE_OTHER` | `1` | Other type |
| `MIB_IF_TYPE_ETHERNET` | `6` | Ethernet (wired) |
| `MIB_IF_TYPE_TOKENRING` | `9` | Token Ring (legacy) |
| `MIB_IF_TYPE_PPP` | `23` | PPP (dial-up / some VPNs) |
| `MIB_IF_TYPE_LOOPBACK` | `24` | Loopback (127.0.0.1) |
| `MIB_IF_TYPE_SLIP` | `28` | SLIP (legacy) |
| `IF_TYPE_IEEE80211` | `71` | Wi-Fi |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer too small — pOutBufLen holds the size needed |
| `ERROR_NO_DATA` | `232` | No adapters |
