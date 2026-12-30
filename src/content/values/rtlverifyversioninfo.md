---
title: "RtlVerifyVersionInfo တန်ဖိုးများ"
api: "RtlVerifyVersionInfo"
slug_ref: "rtlverifyversioninfo"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TypeMask — VER_* flag

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VER_MINORVERSION` | `0x0000001` | Minor version စစ် |
| `VER_MAJORVERSION` | `0x0000002` | Major version စစ် |
| `VER_BUILDNUMBER` | `0x0000004` | Build နံပါတ် စစ် |
| `VER_PLATFORMID` | `0x0000008` | Platform စစ် |
| `VER_SERVICEPACKMINOR` | `0x0000010` | Service pack minor |
| `VER_SERVICEPACKMAJOR` | `0x0000020` | Service pack major |
| `VER_SUITENAME` | `0x0000040` | Suite စစ် |
| `VER_PRODUCT_TYPE` | `0x0000080` | Product type (workstation/server) |

## Condition — နှိုင်းပုံ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VER_EQUAL` | `1` | တူရမယ် |
| `VER_GREATER` | `2` | ကြီးရမယ် |
| `VER_GREATER_EQUAL` | `3` | ကြီး/တူ ရမယ် |
| `VER_LESS` | `4` | ငယ်ရမယ် |
| `VER_LESS_EQUAL` | `5` | ငယ်/တူ ရမယ် |
| `VER_AND` | `6` | Bit အကုန် ပါရမယ် |
| `VER_OR` | `7` | Bit တစ်ခုခု ပါရမယ် |
