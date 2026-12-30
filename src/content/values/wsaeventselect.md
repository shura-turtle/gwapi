---
title: "WSAEventSelect တန်ဖိုးများ"
api: "WSAEventSelect"
slug_ref: "wsaeventselect"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## lNetworkEvents — FD_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FD_READ` | `0x00000001` | ဖတ်စရာ data ရှိပြီ |
| `FD_WRITE` | `0x00000002` | ရေးလို့ရပြီ |
| `FD_OOB` | `0x00000004` | Out-of-band data ရှိပြီ |
| `FD_ACCEPT` | `0x00000008` | Connection အသစ် လက်ခံလို့ရပြီ |
| `FD_CONNECT` | `0x00000010` | Connect ပြီးပြီ |
| `FD_CLOSE` | `0x00000020` | တစ်ဖက်က ပိတ်လိုက်ပြီ |
| `FD_QOS` | `0x00000040` | QoS ပြောင်းပြီ |
| `FD_GROUP_QOS` | `0x00000080` | Group QoS ပြောင်းပြီ |
| `FD_ROUTING_INTERFACE_CHANGE` | `0x00000100` | Routing interface ပြောင်းပြီ |
| `FD_ADDRESS_LIST_CHANGE` | `0x00000200` | လိပ်စာ စာရင်း ပြောင်းပြီ |
| `FD_ALL_EVENTS` | `0x000003FF` | အပေါ်က အကုန် |
| `FD_ALL_TYPES` | `0x0000000A` | Event အမျိုးအစား အကုန် |
