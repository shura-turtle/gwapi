---
title: "CreateToolhelp32Snapshot တန်ဖိုးများ"
api: "CreateToolhelp32Snapshot"
slug_ref: "createtoolhelp32snapshot"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — TH32CS_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TH32CS_INHERIT` | `0x80000000` | Handle ကို child ဆက်ခံခွင့်ပေး |
| `TH32CS_SNAPHEAPLIST` | `0x00000001` | Heap စာရင်း |
| `TH32CS_SNAPPROCESS` | `0x00000002` | Process စာရင်း |
| `TH32CS_SNAPTHREAD` | `0x00000004` | Thread စာရင်း |
| `TH32CS_SNAPMODULE` | `0x00000008` | Module (DLL) စာရင်း — 64-bit |
| `TH32CS_SNAPMODULE32` | `0x00000010` | 32-bit module စာရင်း |
| `TH32CS_SNAPALL` | `0x0000001F` | အပေါ်က အကုန် ပေါင်း |

Module စာရင်းဆိုရင် `TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32` = `0x18` တွဲသုံးတတ်တယ်။
