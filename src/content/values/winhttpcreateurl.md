---
title: "WinHttpCreateUrl တန်ဖိုးများ"
api: "WinHttpCreateUrl"
slug_ref: "winhttpcreateurl"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — ICU_*

| Name | Hex | Meaning |
|---|---|---|
| `ICU_ESCAPE` | `0x80000000` | URL ကို escape လုပ် |
| `ICU_NO_ENCODE` | `0x20000000` | Encode မလုပ်နဲ့ |
| `ICU_DECODE` | `0x10000000` | %XX ကို decode လုပ် |
| `ICU_NO_META` | `0x08000000` | Meta စာလုံး မပြောင်းနဲ့ |
| `ICU_ENCODE_SPACES_ONLY` | `0x04000000` | Space ပဲ encode လုပ် |
| `ICU_BROWSER_MODE` | `0x02000000` | Browser ပုံစံ |
| `ICU_ENCODE_PERCENT` | `0x00001000` | % ကို encode လုပ် |
| `ICU_ESCAPE_AUTHORITY` | `0x00002000` | Authority အပိုင်းကို escape လုပ် |
| `ICU_REJECT_USERPWD` | `0x00004000` | URL ထဲက user:password ကို ငြင်း |
