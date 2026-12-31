---
title: "GetStartupInfoW တန်ဖိုးများ"
api: "GetStartupInfoW"
slug_ref: "getstartupinfow"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — STARTF_* အဓိက flag များ

| Name | Hex | Meaning |
|---|---|---|
| `STARTF_USESHOWWINDOW` | `0x00000001` | wShowWindow ကို သုံးတယ် |
| `STARTF_USESTDHANDLES` | `0x00000100` | hStdInput/Output/Error ကို သုံးတယ် |
| `STARTF_USEPOSITION` | `0x00000004` | Window နေရာ သတ်မှတ်ထားတယ် |
| `STARTF_USESIZE` | `0x00000002` | Window အရွယ် သတ်မှတ်ထားတယ် |

## wShowWindow — အဓိက တန်ဖိုး

| Name | Hex | Meaning |
|---|---|---|
| `SW_HIDE` | `0` | Window ဖျောက်ထားတယ် |
| `SW_SHOWNORMAL` | `1` | ပုံမှန် ပြတယ် |
