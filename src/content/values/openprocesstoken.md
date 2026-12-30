---
title: "OpenProcessToken တန်ဖိုးများ"
api: "OpenProcessToken"
slug_ref: "openprocesstoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DesiredAccess — TOKEN_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Process အတွက် primary token အဖြစ် တပ်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ပွားခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate လုပ်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် မေးခွင့် |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Token source မေးခွင့် |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Privilege ဖွင့်/ပိတ်ခွင့် |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group တွေ ပြင်ခွင့် |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Default owner/DACL ပြင်ခွင့် |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Session ID ပြင်ခွင့် |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | လုပ်ခွင့် အကုန် |
| `TOKEN_READ` | `0x20008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x200E0` | READ_CONTROL \| ADJUST_PRIVILEGES \| ADJUST_GROUPS \| ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL ပဲ |
