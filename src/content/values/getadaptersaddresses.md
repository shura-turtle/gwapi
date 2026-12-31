---
title: "GetAdaptersAddresses တန်ဖိုးများ"
api: "GetAdaptersAddresses"
slug_ref: "getadaptersaddresses"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## Family

| Name | Hex | Meaning |
|---|---|---|
| `AF_UNSPEC` | `0` | IPv4 + IPv6 အကုန် |
| `AF_INET` | `2` | IPv4 ပဲ |
| `AF_INET6` | `23` | IPv6 ပဲ |

## Flags — GAA_FLAG_* (တွဲသုံးလို့ရတယ်)

| Name | Hex | Meaning |
|---|---|---|
| `GAA_FLAG_SKIP_UNICAST` | `0x0001` | Unicast လိပ်စာတွေ ကျော် |
| `GAA_FLAG_SKIP_ANYCAST` | `0x0002` | Anycast လိပ်စာတွေ ကျော် |
| `GAA_FLAG_SKIP_MULTICAST` | `0x0004` | Multicast လိပ်စာတွေ ကျော် |
| `GAA_FLAG_SKIP_DNS_SERVER` | `0x0008` | DNS server တွေ ကျော် |
| `GAA_FLAG_INCLUDE_PREFIX` | `0x0010` | Prefix (subnet) အချက်တွေ ထည့် |
| `GAA_FLAG_SKIP_FRIENDLY_NAME` | `0x0020` | Friendly name ကျော် |
| `GAA_FLAG_INCLUDE_WINS_INFO` | `0x0040` | WINS server အချက်တွေ ထည့် |
| `GAA_FLAG_INCLUDE_GATEWAYS` | `0x0080` | Gateway လိပ်စာတွေ ထည့် — မထည့်ရင် မရဘူး |
| `GAA_FLAG_INCLUDE_ALL_INTERFACES` | `0x0100` | ပိတ်ထားတဲ့ interface တွေပါ ထည့် |
| `GAA_FLAG_INCLUDE_ALL_COMPARTMENTS` | `0x0200` | Compartment အကုန် ထည့် |
| `GAA_FLAG_INCLUDE_TUNNEL_BINDINGORDER` | `0x0400` | Tunnel binding order ထည့် |

## IP_ADAPTER_ADDRESSES field အရေးကြီးတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `Next` | `pointer` | နောက် adapter၊ နောက်ဆုံးမှာ NULL |
| `AdapterName` | `char*` | Adapter GUID နာမည် |
| `FirstUnicastAddress` | `list` | ကိုယ့် IP လိပ်စာတွေ (sockaddr) |
| `FirstDnsServerAddress` | `list` | DNS server လိပ်စာတွေ |
| `FirstGatewayAddress` | `list` | Gateway လိပ်စာတွေ (flag ထည့်မှ ရတယ်) |
| `DnsSuffix / Description / FriendlyName` | `PWCHAR` | DNS suffix၊ ဖော်ပြချက်၊ “Wi-Fi” လို နာမည် |
| `PhysicalAddress / PhysicalAddressLength` | `BYTE[] / DWORD` | MAC လိပ်စာနဲ့ အရှည် |
| `Mtu` | `DWORD` | Packet အကြီးဆုံး အရွယ် |
| `IfType` | `DWORD` | Adapter အမျိုးအစား (6=Ethernet, 71=Wi-Fi, 24=loopback) |
| `OperStatus` | `IF_OPER_STATUS` | အခြေအနေ — 1=Up, 2=Down, 6=NotPresent |
| `TransmitLinkSpeed / ReceiveLinkSpeed` | `ULONG64` | ပို့/လက်ခံ မြန်နှုန်း (bit per second) |
| `Luid` | `NET_LUID` | Interface ရဲ့ LUID — ConvertInterfaceLuidToNameW မှာ သုံး |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer မလောက်ဘူး — SizePointer မှာ လိုတဲ့ အရွယ် |
| `ERROR_NO_DATA` | `232` | တောင်းတဲ့ family အတွက် လိပ်စာ မရှိဘူး |
