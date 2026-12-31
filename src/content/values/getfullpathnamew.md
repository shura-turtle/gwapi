---
title: "GetFullPathNameW တန်ဖိုးများ"
api: "GetFullPathNameW"
slug_ref: "getfullpathnamew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — ပြန်ရတဲ့ အရှည်

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ကျတယ် — GetLastError() စစ် |
| `buffer ထက် ကြီးတဲ့ တန်ဖိုး` | `—` | Buffer မလောက်ဘူး — အဲဒီအရွယ်နဲ့ ပြန်ခေါ် |
| `MAX_PATH` | `260` | ပုံမှန် လမ်းကြောင်း အရှည် အကန့်အသတ် (စာလုံး) |
