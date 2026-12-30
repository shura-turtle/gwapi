---
title: "freeaddrinfo တန်ဖိုးများ"
api: "freeaddrinfo"
slug_ref: "freeaddrinfo"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## hints.ai_flags — AI_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `AI_PASSIVE` | `0x00000001` | Bind လုပ်ဖို့ လိပ်စာ (server) |
| `AI_CANONNAME` | `0x00000002` | Canonical နာမည် ပြန်ပေး |
| `AI_NUMERICHOST` | `0x00000004` | Host က ကိန်းဂဏန်း IP ပဲ ဖြစ်ရမယ် (DNS မရှာနဲ့) |
| `AI_NUMERICSERV` | `0x00000008` | Service က port နံပါတ်ပဲ ဖြစ်ရမယ် |
| `AI_ALL` | `0x00000100` | IPv4 + IPv6 အကုန် ပြန်ပေး |
| `AI_ADDRCONFIG` | `0x00000400` | စက်မှာ ရှိတဲ့ family ပဲ ပြန်ပေး |
| `AI_V4MAPPED` | `0x00000800` | IPv4 ကို IPv6 ပုံစံ ပြောင်းပေး |
| `AI_NON_AUTHORITATIVE` | `0x00004000` | Authoritative မဟုတ်လည်း ရတယ် |
| `AI_SECURE` | `0x00008000` | လုံခြုံတဲ့ နည်းနဲ့ပဲ ရှာ |
| `AI_RETURN_PREFERRED_NAMES` | `0x00010000` | နှစ်သက်တဲ့ နာမည် ပြန်ပေး |
| `AI_FQDN` | `0x00020000` | FQDN ပြန်ပေး |
| `AI_FILESERVER` | `0x00040000` | File server အတွက် |
| `AI_DISABLE_IDN_ENCODING` | `0x00080000` | IDN encoding ပိတ် |

## hints.ai_family / ai_socktype / ai_protocol

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `AF_UNSPEC` | `0x0 (0)` | Family မသတ်မှတ် |
| `AF_INET` | `0x2 (2)` | IPv4 |
| `AF_INET6` | `0x17 (23)` | IPv6 |
| `SOCK_STREAM` | `0x1 (1)` | TCP |
| `SOCK_DGRAM` | `0x2 (2)` | UDP |
| `IPPROTO_TCP` | `0x6 (6)` | TCP |
| `IPPROTO_UDP` | `0x11 (17)` | UDP |

## အဖြေ error code — EAI_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EAI_AGAIN` | `11002` | ခဏကျတယ် — ပြန်ကြိုးစား |
| `EAI_BADFLAGS` | `10022` | Flag မမှန်ဘူး |
| `EAI_FAIL` | `11003` | ပြန်ကောင်းစရာ မရှိ |
| `EAI_FAMILY` | `10047` | Family မရဘူး |
| `EAI_MEMORY` | `10055` | Memory မလုံလောက် |
| `EAI_NONAME` | `11001` | နာမည် မတွေ့ဘူး |
| `EAI_SERVICE` | `10109` | Service မရဘူး |
| `EAI_SOCKTYPE` | `10044` | Socket type မရဘူး |
