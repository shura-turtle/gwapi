---
title: "GetExitCodeThread တန်ဖိုးများ"
api: "GetExitCodeThread"
slug_ref: "getexitcodethread"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## lpExitCode — တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `STILL_ACTIVE` | `0x103 (259)` | Thread မပြီးသေးဘူး |
| `0` | `0x0` | ပုံမှန် အောင်မြင်ပြီး ပြီးသွားတယ် |
| `0 မဟုတ်တဲ့ တန်ဖိုး` | `—` | Thread ကိုယ်တိုင် သတ်မှတ်တဲ့ ရလဒ်/အမှား |
