---
title: "WSAIoctl တန်ဖိုးများ"
api: "WSAIoctl"
slug_ref: "wsaioctl"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwIoControlCode — SIO_* / FION* code အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FIONREAD` | `0x4004667F` | ဖတ်စရာ byte ဘယ်လောက် ရှိလဲ မေး |
| `FIONBIO` | `0x8004667E` | Non-blocking mode ဖွင့်/ပိတ် |
| `FIOASYNC` | `0x8004667D` | Async mode |
| `SIO_ASSOCIATE_HANDLE` | `0x98000001` | Handle နဲ့ ဆက်စပ် |
| `SIO_ENABLE_CIRCULAR_QUEUEING` | `0x28000002` | Circular queue ဖွင့် |
| `SIO_FIND_ROUTE` | `0x48000003` | Route ရှာ |
| `SIO_FLUSH` | `0x28000004` | Buffer ရှင်းပစ် |
| `SIO_GET_BROADCAST_ADDRESS` | `0x48000005` | Broadcast လိပ်စာ ယူ |
| `SIO_GET_EXTENSION_FUNCTION_POINTER` | `0xC8000006` | Extension function pointer ယူ (AcceptEx စသည်) |
| `SIO_GET_QOS` | `0xC8000007` | QoS ယူ |
| `SIO_GET_GROUP_QOS` | `0xC8000008` | Group QoS ယူ |
| `SIO_MULTIPOINT_LOOPBACK` | `0x98000009` | Multipoint loopback |
| `SIO_MULTICAST_SCOPE` | `0x9800000A` | Multicast scope |
| `SIO_SET_QOS` | `0x8800000B` | QoS သတ်မှတ် |
| `SIO_SET_GROUP_QOS` | `0x8800000C` | Group QoS သတ်မှတ် |
| `SIO_TRANSLATE_HANDLE` | `0xC800000D` | Handle ပြောင်း |
| `SIO_ROUTING_INTERFACE_QUERY` | `0xC8000014` | Routing interface မေး |
| `SIO_ROUTING_INTERFACE_CHANGE` | `0x88000015` | Routing interface ပြောင်းရင် အသိပေး |
| `SIO_ADDRESS_LIST_QUERY` | `0x48000016` | လိပ်စာ စာရင်း မေး |
| `SIO_ADDRESS_LIST_CHANGE` | `0x28000017` | လိပ်စာ စာရင်း ပြောင်းရင် အသိပေး |
| `SIO_QUERY_TARGET_PNP_HANDLE` | `0x48000018` | PnP handle မေး |
| `SIO_QUERY_WFP_ALE_ENDPOINT_HANDLE` | `0x48000019` | WFP endpoint handle မေး |
| `SIO_RCVALL` | `0x98000001` | Packet အကုန် လက်ခံ (sniffer) — RCVALL_* တန်ဖိုး ပေးရတယ် |
| `RCVALL_OFF` | `0x0 (0)` | အကုန် လက်ခံတာ ပိတ် |
| `RCVALL_ON` | `0x1 (1)` | IP packet အကုန် လက်ခံ |
| `RCVALL_SOCKETLEVELONLY` | `0x2 (2)` | Socket level packet ပဲ |
| `RCVALL_IPLEVEL` | `0x3 (3)` | IP level အကုန် |
