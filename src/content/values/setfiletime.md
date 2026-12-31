---
title: "SetFileTime တန်ဖိုးများ"
api: "SetFileTime"
slug_ref: "setfiletime"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FILETIME — အချိန် ပုံစံ

| Name | Hex | Meaning |
|---|---|---|
| `FILETIME` | `8 byte` | 1601-01-01 ကနေ 100-nanosecond အရေအတွက် (UTC) |
| `-1 (အကုန် 0xFF)` | `—` | အဲဒီအချိန်ကို နောက်ပိုင်း ပြင်တာတွေက မပြောင်းအောင် ထိန်းထား |
