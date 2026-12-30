---
title: "ShowWindow တန်ဖိုးများ"
api: "ShowWindow"
slug_ref: "showwindow"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nCmdShow — SW_* တန်ဖိုး အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SW_HIDE` | `0x0 (0)` | ဖျောက် |
| `SW_SHOWNORMAL / SW_NORMAL` | `0x1 (1)` | ပုံမှန်ပြ |
| `SW_SHOWMINIMIZED` | `0x2 (2)` | Minimize ပြီးပြ |
| `SW_SHOWMAXIMIZED / SW_MAXIMIZE` | `0x3 (3)` | Maximize ပြီးပြ |
| `SW_SHOWNOACTIVATE` | `0x4 (4)` | ပြ၊ focus မယူ |
| `SW_SHOW` | `0x5 (5)` | လက်ရှိအတိုင်း ပြ |
| `SW_MINIMIZE` | `0x6 (6)` | Minimize |
| `SW_SHOWMINNOACTIVE` | `0x7 (7)` | Minimize ပြ၊ focus မယူ |
| `SW_SHOWNA` | `0x8 (8)` | လက်ရှိအတိုင်း ပြ၊ focus မယူ |
| `SW_RESTORE` | `0x9 (9)` | မူလအတိုင်း ပြန်ထား |
| `SW_SHOWDEFAULT` | `0xA (10)` | Startup သတ်မှတ်တဲ့အတိုင်း ပြ |
| `SW_FORCEMINIMIZE` | `0xB (11)` | အတင်း minimize |
