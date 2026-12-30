---
title: "WSARecv တန်ဖိုးများ"
api: "WSARecv"
slug_ref: "wsarecv"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## flags — MSG_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MSG_OOB` | `0x1 (1)` | Out-of-band (အရေးပေါ်) data |
| `MSG_PEEK` | `0x2 (2)` | Queue က မဖြုတ်ဘဲ ကြည့်ရုံ (recv) |
| `MSG_DONTROUTE` | `0x4 (4)` | Routing မလုပ်ဘဲ တိုက်ရိုက်ပို့ (send) |
| `MSG_WAITALL` | `0x8 (8)` | Buffer ပြည့်မှ ပြန် (recv, stream socket) |
| `MSG_PUSH_IMMEDIATE` | `0x20 (32)` | ချက်ချင်း ပို့ (send) |
| `MSG_PARTIAL` | `0x8000 (32768)` | Data တစ်စိတ်တစ်ပိုင်းပဲ (WSA) |
| `MSG_INTERRUPT` | `0x10 (16)` | Interrupt (WSA) |
| `MSG_MAXIOVLEN` | `0x10 (16)` | IO vector အများဆုံး |
