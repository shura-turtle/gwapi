---
title: "Process32FirstW တန်ဖိုးများ"
api: "Process32FirstW"
slug_ref: "process32firstw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ဆက်စပ် — snapshot flag များ (CreateToolhelp32Snapshot)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TH32CS_SNAPPROCESS` | `0x00000002` | Process စာရင်း |
| `TH32CS_SNAPMODULE` | `0x00000008` | Module စာရင်း (64-bit) |
| `TH32CS_SNAPMODULE32` | `0x00000010` | Module စာရင်း (32-bit) |
| `TH32CS_SNAPTHREAD` | `0x00000004` | Thread စာရင်း |
| `TH32CS_SNAPHEAPLIST` | `0x00000001` | Heap စာရင်း |
| `TH32CS_SNAPALL` | `0x0000001F` | အကုန် |
| `ERROR_NO_MORE_FILES` | `0x12 (18)` | စာရင်း ကုန်သွားရင် GetLastError က ဒါပြန်တယ် |
