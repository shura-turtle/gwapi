---
title: "GetCurrentDirectoryW တန်ဖိုးများ"
api: "GetCurrentDirectoryW"
slug_ref: "getcurrentdirectoryw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — ပြန်ရတဲ့ အရှည်

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ကျတယ် — GetLastError() စစ် |
| `MAX_PATH` | `260` | ပုံမှန် buffer အရွယ် |
| `buffer ထက် ကြီးတဲ့ တန်ဖိုး` | `—` | လိုအပ်တဲ့ အရွယ် — အဲဒီအရွယ်နဲ့ ပြန်ခေါ် |
