---
title: "PeekMessageW တန်ဖိုးများ"
api: "PeekMessageW"
slug_ref: "peekmessagew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## wRemoveMsg — PM_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PM_NOREMOVE` | `0x0000` | Message ကို queue ထဲ ထားခဲ့ (ကြည့်ရုံ) |
| `PM_REMOVE` | `0x0001` | Message ကို queue က ဖြုတ်ယူ |
| `PM_NOYIELD` | `0x0002` | တခြား thread ကို အလှည့် မပေးနဲ့ |
| `PM_QS_INPUT` | `0x0004` | Input message ပဲ |
| `PM_QS_PAINT` | `0x0008` | Paint message ပဲ |
| `PM_QS_POSTMESSAGE` | `0x0010` | Post လုပ်ထားတဲ့ message ပဲ |
| `PM_QS_SENDMESSAGE` | `0x0020` | Send လုပ်ထားတဲ့ message ပဲ |
