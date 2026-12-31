---
title: "GetIfTable တန်ဖိုးများ"
api: "GetIfTable"
slug_ref: "getiftable"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## MIB_IFROW field အရေးကြီးတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Interface အရေအတွက် |
| `dwIndex` | `DWORD` | Interface index နံပါတ် |
| `wszName` | `WCHAR[]` | Interface နာမည် |
| `dwType` | `DWORD` | အမျိုးအစား — အောက်မှာ ကြည့် |
| `dwMtu` | `DWORD` | Packet အကြီးဆုံး အရွယ် |
| `dwSpeed` | `DWORD` | မြန်နှုန်း (bit per second) |
| `bPhysAddr / dwPhysAddrLen` | `BYTE[] / DWORD` | MAC လိပ်စာနဲ့ အရှည် |
| `dwAdminStatus` | `DWORD` | Admin က ဖွင့်/ပိတ် ထားလား — 1=Up, 2=Down |
| `dwOperStatus` | `DWORD` | တကယ့် အခြေအနေ — အောက်မှာ ကြည့် |
| `dwInOctets / dwOutOctets` | `DWORD` | လက်ခံ/ပို့ထားတဲ့ byte စုစုပေါင်း |
| `dwInErrors / dwOutErrors` | `DWORD` | လက်ခံ/ပို့ error အရေအတွက် |
| `dwInDiscards / dwOutDiscards` | `DWORD` | ပစ်လိုက်ရတဲ့ packet အရေအတွက် |

## dwType နဲ့ dwOperStatus

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IF_TYPE_ETHERNET` | `6` | Ethernet (ကြိုး) |
| `IF_TYPE_IEEE80211` | `71` | Wi-Fi |
| `MIB_IF_TYPE_LOOPBACK` | `24` | Loopback |
| `MIB_IF_TYPE_PPP` | `23` | PPP |
| `IF_OPER_STATUS_NON_OPERATIONAL` | `0` | အလုပ်မလုပ်ဘူး |
| `IF_OPER_STATUS_UNREACHABLE` | `1` | မရောက်နိုင်ဘူး |
| `IF_OPER_STATUS_DISCONNECTED` | `2` | ချိတ်ဆက်မှု ပြတ်နေတယ် |
| `IF_OPER_STATUS_CONNECTING` | `3` | ချိတ်နေတယ် |
| `IF_OPER_STATUS_CONNECTED` | `4` | ချိတ်ထားတယ် |
| `IF_OPER_STATUS_OPERATIONAL` | `5` | အလုပ်လုပ်နေတယ် — ပုံမှန် ကောင်းတဲ့ အခြေအနေ |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer မလောက်ဘူး — pdwSize မှာ လိုတဲ့ အရွယ် |
