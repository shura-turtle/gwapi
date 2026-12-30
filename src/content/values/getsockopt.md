---
title: "getsockopt တန်ဖိုးများ"
api: "getsockopt"
slug_ref: "getsockopt"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## level — option က ဘယ်အလွှာကလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SOL_SOCKET` | `0xFFFF (65535)` | Socket အဆင့် option တွေ (SO_*) |
| `IPPROTO_TCP` | `0x0006 (6)` | TCP အဆင့် option တွေ (TCP_*) |
| `IPPROTO_UDP` | `0x0011 (17)` | UDP အဆင့် |
| `IPPROTO_IP` | `0x0000 (0)` | IPv4 အဆင့် option တွေ (IP_*) |
| `IPPROTO_IPV6` | `0x0029 (41)` | IPv6 အဆင့် option တွေ (IPV6_*) |

## optname (level = SOL_SOCKET) — SO_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SO_DEBUG` | `0x0001` | Debug အချက်အလက် မှတ်ထား (BOOL) |
| `SO_ACCEPTCONN` | `0x0002` | Listen လုပ်နေလား မေးတာ (getsockopt ပဲ၊ BOOL) |
| `SO_REUSEADDR` | `0x0004` | သုံးပြီးသား address/port ကို ပြန်သုံးခွင့်ပေး (BOOL) |
| `SO_KEEPALIVE` | `0x0008` | Keep-alive packet ပို့ပြီး ဆက်သွယ်မှု စစ်ထား (BOOL) |
| `SO_DONTROUTE` | `0x0010` | Routing မလုပ်ဘဲ တိုက်ရိုက်ပို့ (BOOL) |
| `SO_BROADCAST` | `0x0020` | Broadcast packet ပို့ခွင့်ပေး (BOOL) — UDP အတွက် လိုတယ် |
| `SO_USELOOPBACK` | `0x0040` | Loopback သုံး (ခေတ်ဟောင်း) |
| `SO_LINGER` | `0x0080` | Close လုပ်တဲ့အခါ data ကုန်အောင် စောင့်မလား (linger struct) |
| `SO_OOBINLINE` | `0x0100` | Out-of-band data ကို ပုံမှန် data စီးကြောင်းထဲ ထည့်ပေး (BOOL) |
| `SO_DONTLINGER` | `0xFF7F` | ~SO_LINGER — close လုပ်ရင် မစောင့်နဲ့ (BOOL) |
| `SO_EXCLUSIVEADDRUSE` | `0xFFFB` | ~SO_REUSEADDR — address ကို ကိုယ်တစ်ယောက်တည်းပဲ သုံးမယ် (BOOL) |
| `SO_SNDBUF` | `0x1001` | ပို့တဲ့ buffer အရွယ် (int, bytes) |
| `SO_RCVBUF` | `0x1002` | လက်ခံတဲ့ buffer အရွယ် (int, bytes) |
| `SO_SNDLOWAT` | `0x1003` | ပို့ဖို့ အနည်းဆုံး စုရမယ့် byte (int) |
| `SO_RCVLOWAT` | `0x1004` | လက်ခံဖို့ အနည်းဆုံး byte (int) |
| `SO_SNDTIMEO` | `0x1005` | ပို့တာ timeout (int, ms) |
| `SO_RCVTIMEO` | `0x1006` | လက်ခံတာ timeout (int, ms) |
| `SO_ERROR` | `0x1007` | နောက်ဆုံး error ကို ဖတ်ပြီး ရှင်းပစ် (getsockopt ပဲ) |
| `SO_TYPE` | `0x1008` | Socket type (SOCK_STREAM စသည်) မေးတာ (getsockopt ပဲ) |
| `SO_GROUP_ID` | `0x2001` | Socket group ID (reserved) |
| `SO_GROUP_PRIORITY` | `0x2002` | Socket group priority (reserved) |
| `SO_MAX_MSG_SIZE` | `0x2003` | Message အကြီးဆုံး အရွယ် (getsockopt ပဲ) |
| `SO_PROTOCOL_INFOA` | `0x2004` | Protocol အချက်အလက် (ANSI struct) |
| `SO_PROTOCOL_INFOW` | `0x2005` | Protocol အချက်အလက် (Unicode struct) |
| `SO_CONDITIONAL_ACCEPT` | `0x3002` | Accept လုပ်မလား ကိုယ်တိုင် ဆုံးဖြတ်မယ် (BOOL) |
| `SO_PAUSE_ACCEPT` | `0x3003` | Accept ကို ခဏရပ်ထား (BOOL) |
| `SO_COMPARTMENT_ID` | `0x3004` | Network compartment ID |
| `SO_RANDOMIZE_PORT` | `0x3005` | Port ကို ကျပန်း ရွေးပေး (BOOL) |
| `SO_PORT_SCALABILITY` | `0x3006` | Port scalability ဖွင့် (BOOL) |
| `SO_REUSE_UNICASTPORT` | `0x3007` | Unicast port ပြန်သုံးခွင့် (BOOL) |
| `SO_REUSE_MULTICASTPORT` | `0x3008` | Multicast port ပြန်သုံးခွင့် (BOOL) |

## optname (level = IPPROTO_TCP) — TCP_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TCP_NODELAY` | `0x0001` | Nagle algorithm ပိတ် — data ကို မစုဘဲ ချက်ချင်းပို့ (BOOL)၊ game/chat အတွက် |
| `TCP_EXPEDITED_1122` | `0x0002` | Urgent data ကို RFC 1122 ပုံစံနဲ့ ကိုင်တွယ် |
| `TCP_KEEPALIVE` | `0x0003` | Keep-alive စစ်ဆေးချိန် (int, ms) |
| `TCP_MAXSEG` | `0x0004` | Segment အကြီးဆုံး အရွယ် MSS (int) |
| `TCP_MAXRT` | `0x0005` | Retransmission အများဆုံး ကြာချိန် (စက္ကန့်) |
| `TCP_STDURG` | `0x0006` | Urgent pointer ကို standard ပုံစံ သုံး |
| `TCP_NOURG` | `0x0007` | Urgent data မသုံး |
| `TCP_ATMARK` | `0x0008` | Urgent mark မှာ ရောက်နေလား မေး |
| `TCP_NOSYNRETRIES` | `0x0009` | SYN ပြန်ပို့တဲ့ အကြိမ် |
| `TCP_TIMESTAMPS` | `0x000A` | TCP timestamp option ဖွင့် |
| `TCP_OFFLOAD_PREFERENCE` | `0x000B` | Offload ဦးစားပေး သတ်မှတ် |
| `TCP_CONGESTION_ALGORITHM` | `0x000C` | Congestion control algorithm ရွေး |
| `TCP_DELAY_FIN_ACK` | `0x000D` | FIN ACK ကို နှောင့်နှေးပေး |
| `TCP_MAXRTMS` | `0x000E` | Retransmission ကြာချိန် (ms) |
| `TCP_FASTOPEN` | `0x000F` | TCP Fast Open ဖွင့် (BOOL) |
| `TCP_KEEPCNT` | `0x0010` | Keep-alive စမ်းတဲ့ အကြိမ်ရေ |
| `TCP_KEEPINTVL` | `0x0011` | Keep-alive စမ်းတဲ့ ကြားချိန် (စက္ကန့်) |
| `TCP_FAIL_CONNECT_ON_ICMP_ERROR` | `0x0012` | ICMP error ရရင် connect ကို ကျခိုင်း |
| `TCP_ICMP_ERROR_INFO` | `0x0013` | ICMP error အချက်အလက် ဖတ် |
| `TCP_BSDURGENT` | `0x7000` | Urgent data ကို BSD ပုံစံနဲ့ ကိုင်တွယ် |

## optname (level = IPPROTO_IP) — IP_* အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IP_OPTIONS` | `0x01 (1)` | IP header option တွေ |
| `IP_HDRINCL` | `0x02 (2)` | IP header ကိုယ်တိုင် ရေးမယ် (raw socket, BOOL) |
| `IP_TOS` | `0x03 (3)` | Type of Service |
| `IP_TTL` | `0x04 (4)` | Time To Live — packet ဖြတ်နိုင်တဲ့ hop အရေအတွက် |
| `IP_MULTICAST_IF` | `0x09 (9)` | Multicast ပို့မယ့် network interface |
| `IP_MULTICAST_TTL` | `0x0A (10)` | Multicast packet ရဲ့ TTL |
| `IP_MULTICAST_LOOP` | `0x0B (11)` | ကိုယ်ပို့တဲ့ multicast ကိုယ် ပြန်လက်ခံမလား (BOOL) |
| `IP_ADD_MEMBERSHIP` | `0x0C (12)` | Multicast group ထဲ ဝင် |
| `IP_DROP_MEMBERSHIP` | `0x0D (13)` | Multicast group က ထွက် |
| `IP_DONTFRAGMENT` | `0x0E (14)` | Packet ကို မခွဲနဲ့ (BOOL) |
| `IP_ADD_SOURCE_MEMBERSHIP` | `0x0F (15)` | Source သတ်မှတ်ပြီး multicast group ဝင် |
| `IP_DROP_SOURCE_MEMBERSHIP` | `0x10 (16)` | Source သတ်မှတ် multicast က ထွက် |
| `IP_BLOCK_SOURCE` | `0x11 (17)` | Source တစ်ခုကို ပိတ် |
| `IP_UNBLOCK_SOURCE` | `0x12 (18)` | ပိတ်ထားတဲ့ source ပြန်ဖွင့် |
| `IP_PKTINFO` | `0x13 (19)` | Packet အချက်အလက် လက်ခံ (BOOL) |
| `IP_HOPLIMIT` | `0x15 (21)` | Hop limit |
| `IP_RECEIVE_BROADCAST` | `0x16 (22)` | Broadcast လက်ခံမလား (BOOL) |
| `IP_RECVIF` | `0x18 (24)` | ဝင်လာတဲ့ interface အချက်အလက် လက်ခံ |
| `IP_RECVDSTADDR` | `0x19 (25)` | ပို့လိုက်တဲ့ လိပ်စာ လက်ခံ |
| `IP_IF_LIST` | `0x1C (28)` | Interface စာရင်း |
| `IP_ADD_IFLIST` | `0x1D (29)` | Interface စာရင်းထဲ ထည့် |
| `IP_DEL_IFLIST` | `0x1E (30)` | Interface စာရင်းက ဖြုတ် |
| `IP_UNICAST_IF` | `0x1F (31)` | Unicast ပို့မယ့် interface |
| `IP_RTHDR` | `0x20 (32)` | Routing header |
| `IP_GET_IFLIST` | `0x21 (33)` | Interface စာရင်း ယူ |
| `IP_RECVRTHDR` | `0x26 (38)` | Routing header လက်ခံ |
| `IP_TCLASS` | `0x27 (39)` | Traffic class |
| `IP_RECVTCLASS` | `0x28 (40)` | Traffic class လက်ခံ |
| `IP_ORIG_ARRIVAL_IF` | `0x2F (47)` | မူလ ဝင်လာတဲ့ interface |
