---
title: "IcmpSendEcho တန်ဖိုးများ"
api: "IcmpSendEcho"
slug_ref: "icmpsendecho"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## ICMP_ECHO_REPLY field တွေ

| Name | Hex | Meaning |
|---|---|---|
| `Address` | `IPAddr` | အဖြေပြန်တဲ့ စက်ရဲ့ IP |
| `Status` | `ULONG` | အခြေအနေ — အောက်က IP_* ကြည့် |
| `RoundTripTime` | `ULONG` | အသွားအပြန် ကြာချိန် (millisecond) |
| `DataSize / Data` | `USHORT / PVOID` | ပြန်လာတဲ့ data အရွယ်နဲ့ data |
| `Options.Ttl` | `UCHAR` | ပြန်လာတဲ့ packet ရဲ့ TTL |

## Status — IP_* အသုံးများတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `IP_SUCCESS` | `0` | အဖြေ ရပြီ |
| `IP_BUF_TOO_SMALL` | `11001` | Reply buffer သေးလွန်းတယ် |
| `IP_DEST_NET_UNREACHABLE` | `11002` | Network ကို မရောက်နိုင်ဘူး |
| `IP_DEST_HOST_UNREACHABLE` | `11003` | စက်ကို မရောက်နိုင်ဘူး |
| `IP_DEST_PROT_UNREACHABLE` | `11004` | Protocol မရောက်နိုင်ဘူး |
| `IP_DEST_PORT_UNREACHABLE` | `11005` | Port မရောက်နိုင်ဘူး |
| `IP_NO_RESOURCES` | `11006` | Resource မလောက်ဘူး |
| `IP_BAD_OPTION` | `11007` | Option မှားနေတယ် |
| `IP_HW_ERROR` | `11008` | Hardware error |
| `IP_PACKET_TOO_BIG` | `11009` | Packet ကြီးလွန်းတယ် |
| `IP_REQ_TIMED_OUT` | `11010` | အဖြေ မလာဘူး — timeout ကုန်ပြီ |
| `IP_BAD_REQ` | `11011` | Request မှားနေတယ် |
| `IP_BAD_ROUTE` | `11012` | Route မှားနေတယ် |
| `IP_TTL_EXPIRED_TRANSIT` | `11013` | TTL ကုန်သွားတယ် (traceroute က ဒါကို သုံးတယ်) |
| `IP_TTL_EXPIRED_REASSEM` | `11014` | ပြန်ဆက်တုန်း TTL ကုန်တယ် |
| `IP_PARAM_PROBLEM` | `11015` | Parameter ပြဿနာ |
| `IP_SOURCE_QUENCH` | `11016` | တစ်ဖက်က နှေးခိုင်းတယ် |
| `IP_OPTION_TOO_BIG` | `11017` | Option ကြီးလွန်းတယ် |
| `IP_BAD_DESTINATION` | `11018` | လိပ်စာ မှားနေတယ် |
| `IP_GENERAL_FAILURE` | `11050` | အထွေထွေ ကျရှုံးမှု |
