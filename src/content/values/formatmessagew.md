---
title: "FormatMessageW တန်ဖိုးများ"
api: "FormatMessageW"
slug_ref: "formatmessagew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — FORMAT_MESSAGE_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FORMAT_MESSAGE_ALLOCATE_BUFFER` | `0x00000100` | Buffer ကို Windows က ခွဲပေးတယ် (LocalFree နဲ့ လွှတ်ရမယ်) |
| `FORMAT_MESSAGE_IGNORE_INSERTS` | `0x00000200` | %1 %2 တွေ မဖြည့်နဲ့ |
| `FORMAT_MESSAGE_FROM_STRING` | `0x00000400` | စာသားကနေ format လုပ် |
| `FORMAT_MESSAGE_FROM_HMODULE` | `0x00000800` | DLL/module ထဲက message table ကနေ ယူ |
| `FORMAT_MESSAGE_FROM_SYSTEM` | `0x00001000` | System error စာသား ယူ (အသုံးအများဆုံး) |
| `FORMAT_MESSAGE_ARGUMENT_ARRAY` | `0x00002000` | Arguments က array အဖြစ် ပေးထားတယ် |
| `FORMAT_MESSAGE_MAX_WIDTH_MASK` | `0x000000FF` | စာကြောင်း အကျယ် mask (0 = ကန့်သတ်မထား) |
