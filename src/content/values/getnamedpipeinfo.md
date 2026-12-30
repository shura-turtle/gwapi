---
title: "GetNamedPipeInfo တန်ဖိုးများ"
api: "GetNamedPipeInfo"
slug_ref: "getnamedpipeinfo"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Pipe flag တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PIPE_CLIENT_END` | `0x00000000` | Client ဘက် အဆုံး |
| `PIPE_SERVER_END` | `0x00000001` | Server ဘက် အဆုံး |
| `PIPE_TYPE_BYTE` | `0x00000000` | Byte စီးကြောင်း ပုံစံ |
| `PIPE_TYPE_MESSAGE` | `0x00000004` | Message တစ်စောင်ချင်း ခွဲတဲ့ ပုံစံ |
| `PIPE_READMODE_BYTE` | `0x00000000` | Byte ပုံစံနဲ့ ဖတ် |
| `PIPE_READMODE_MESSAGE` | `0x00000002` | Message ပုံစံနဲ့ ဖတ် |
| `PIPE_WAIT` | `0x00000000` | Data မရှိရင် စောင့် |
| `PIPE_NOWAIT` | `0x00000001` | မစောင့်ဘဲ ချက်ချင်း ပြန် |
| `PIPE_REJECT_REMOTE_CLIENTS` | `0x00000008` | Remote client မလက်ခံနဲ့ |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer သေးလို့ ကျန်သေးတယ် |
| `ERROR_BROKEN_PIPE` | `0x6D (109)` | တစ်ဖက်က pipe ပိတ်လိုက်ပြီ |
