---
title: "getpeername တန်ဖိုးများ"
api: "getpeername"
slug_ref: "getpeername"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ဆက်စပ် တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INVALID_SOCKET` | `(SOCKET)~0` | Socket လုပ်တာ ကျရင် ပြန်တဲ့ တန်ဖိုး |
| `SOCKET_ERROR` | `-1 (0xFFFFFFFF)` | Socket API ကျရင် ပြန်တဲ့ တန်ဖိုး — WSAGetLastError() နဲ့ စစ် |
| `AF_INET` | `0x2 (2)` | IPv4 လိပ်စာ (sockaddr_in) |
| `AF_INET6` | `0x17 (23)` | IPv6 လိပ်စာ (sockaddr_in6) |
| `INADDR_ANY` | `0x00000000` | IP လိပ်စာ အားလုံးမှာ နားထောင် (0.0.0.0) |
| `INADDR_LOOPBACK` | `0x7F000001` | ကိုယ့်စက် ကိုယ်ပြန်ဆက် (127.0.0.1) |
| `INADDR_BROADCAST` | `0xFFFFFFFF` | Broadcast လိပ်စာ (255.255.255.255) |
| `INADDR_NONE` | `0xFFFFFFFF` | မမှန်တဲ့ လိပ်စာ (အဖြေ) |

Port နံပါတ်ကို `htons()` နဲ့ network byte order ပြောင်းပေးရတယ်။
