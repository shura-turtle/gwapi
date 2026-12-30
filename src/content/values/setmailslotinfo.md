---
title: "SetMailslotInfo တန်ဖိုးများ"
api: "SetMailslotInfo"
slug_ref: "setmailslotinfo"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Mailslot တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `MAILSLOT_WAIT_FOREVER` | `0xFFFFFFFF (-1)` | Message လာတဲ့အထိ ထာဝရ စောင့် |
| `MAILSLOT_NO_MESSAGE` | `0xFFFFFFFF (-1)` | နောက် message မရှိဘူး (GetMailslotInfo မှာ) |
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | ဆောက်တာ ကျသွားတယ် |
| `GENERIC_WRITE` | `0x40000000` | ပို့သူက CreateFileW မှာ သုံးတဲ့ access |
| `FILE_SHARE_READ` | `0x00000001` | ပို့သူက မျှဝေဖွင့်ဖို့ |
| `OPEN_EXISTING` | `0x00000003 (3)` | ရှိပြီးသား mailslot ကို ဖွင့် |

နာမည်ပုံစံ: `\\.\mailslot\နာမည်` (local)၊ `\\*\mailslot\နာမည်` ဆို domain အတွင်း broadcast။

| Error | Hex | အဓိပ္ပာယ် |
|---|---|---|
| `ERROR_SEM_TIMEOUT` | `0x79 (121)` | Timeout ကုန်သွားတယ်၊ message မလာဘူး |
