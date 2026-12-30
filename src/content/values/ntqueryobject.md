---
title: "NtQueryObject တန်ဖိုးများ"
api: "NtQueryObject"
slug_ref: "ntqueryobject"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ObjectInformationClass — အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ObjectBasicInformation` | `0x0 (0)` | Handle အရေအတွက်, access စသည် |
| `ObjectNameInformation` | `0x1 (1)` | Object နာမည် |
| `ObjectTypeInformation` | `0x2 (2)` | Object အမျိုးအစား နာမည် |
| `ObjectTypesInformation` | `0x3 (3)` | အမျိုးအစား အကုန် |
| `ObjectHandleFlagInformation` | `0x4 (4)` | Handle flag |
| `ObjectSessionInformation` | `0x5 (5)` | Session |
| `ObjectSessionObjectInformation` | `0x6 (6)` | Session object |
