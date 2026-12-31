---
title: "GetShortPathNameW တန်ဖိုးများ"
api: "GetShortPathNameW"
slug_ref: "getshortpathnamew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ကျတယ် — GetLastError() စစ် |
| `buffer ထက် ကြီးတဲ့ တန်ဖိုး` | `—` | လိုအပ်တဲ့ အရွယ် |
| `MAX_PATH` | `260` | ပုံမှန် buffer အရွယ် |
