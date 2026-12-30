---
title: "NtOpenProcessToken တန်ဖိုးများ"
api: "NtOpenProcessToken"
slug_ref: "ntopenprocesstoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DesiredAccess — TOKEN_* access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Primary token အဖြစ် ထည့်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | ကူးခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate လုပ်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | မေးခွင့် |
| `TOKEN_QUERY_SOURCE` | `0x0010` | အရင်းအမြစ် မေးခွင့် |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Privilege ပြင်ခွင့် |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group ပြင်ခွင့် |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Default ပြင်ခွင့် |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Session ID ပြင်ခွင့် |
| `TOKEN_ALL_ACCESS` | `0x000F01FF` | အကုန် |
