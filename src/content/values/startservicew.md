---
title: "StartServiceW တန်ဖိုးများ"
api: "StartServiceW"
slug_ref: "startservicew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Service စဖို့ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_START` | `0x0010` | OpenServiceW မှာ ဒီ access တောင်းထားရမယ် |

## dwStartType — စတင်ပုံ (config မှာ ရှိတာ)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_BOOT_START` | `0x0 (0)` | Boot loader က စတယ် (driver ပဲ) |
| `SERVICE_SYSTEM_START` | `0x1 (1)` | Kernel စတင်ချိန်မှာ စတယ် (driver ပဲ) |
| `SERVICE_AUTO_START` | `0x2 (2)` | စက်ဖွင့်တိုင်း အလိုအလျောက် စတယ် |
| `SERVICE_DEMAND_START` | `0x3 (3)` | လိုမှ / လက်နဲ့ စတယ် (manual) |
| `SERVICE_DISABLED` | `0x4 (4)` | ပိတ်ထားတယ် — စလို့မရ |
