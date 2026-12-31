---
title: "GetBestRoute တန်ဖိုးများ"
api: "GetBestRoute"
slug_ref: "getbestroute"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## MIB_IPFORWARDROW field အရေးကြီးတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `dwForwardDest` | `DWORD` | သွားမယ့် network လိပ်စာ |
| `dwForwardMask` | `DWORD` | Subnet mask |
| `dwForwardNextHop` | `DWORD` | နောက်တစ်ဆင့် gateway IP — အရေးအကြီးဆုံး အဖြေ |
| `dwForwardIfIndex` | `DWORD` | သုံးမယ့် interface index |
| `dwForwardType` | `DWORD` | Route အမျိုးအစား — အောက်မှာ ကြည့် |
| `dwForwardProto` | `DWORD` | Route ကို ဘယ်သူ ထည့်ထားလဲ — အောက်မှာ ကြည့် |
| `dwForwardAge` | `DWORD` | Route သက်တမ်း (စက္ကန့်) |
| `dwForwardMetric1` | `DWORD` | Route ကုန်ကျစရိတ် ကိန်း — နည်းလေ ကောင်းလေ |

## dwForwardType နဲ့ dwForwardProto

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IPROUTE_TYPE_OTHER` | `1` | တခြားအမျိုးအစား |
| `MIB_IPROUTE_TYPE_INVALID` | `2` | မမှန်တဲ့ route |
| `MIB_IPROUTE_TYPE_DIRECT` | `3` | တိုက်ရိုက် ရောက်တယ် — gateway မလိုဘူး |
| `MIB_IPROUTE_TYPE_INDIRECT` | `4` | Gateway ကနေ သွားရတယ် |
| `MIB_IPPROTO_LOCAL` | `2` | ကိုယ့် interface က route |
| `MIB_IPPROTO_NETMGMT` | `3` | Static route (လူက ထည့်ထားတာ) |
| `MIB_IPPROTO_ICMP` | `4` | ICMP redirect က ရတာ |
| `MIB_IPPROTO_RIP` | `8` | RIP protocol က ရတာ |
| `MIB_IPPROTO_OSPF` | `13` | OSPF က ရတာ |
| `MIB_IPPROTO_BGP` | `14` | BGP က ရတာ |
| `MIB_IPPROTO_NT_AUTOSTATIC` | `10002` | Windows က အလိုအလျောက် ထည့်ထားတာ |
| `MIB_IPPROTO_NT_STATIC` | `10006` | Windows static route |
| `ERROR_NETWORK_UNREACHABLE` | `1231` | Route မရှိဘူး |
