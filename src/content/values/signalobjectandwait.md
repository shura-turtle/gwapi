---
title: "SignalObjectAndWait တန်ဖိုးများ"
api: "SignalObjectAndWait"
slug_ref: "signalobjectandwait"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — စောင့်တဲ့ အဖြေ

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0` | `0x00000000 (0)` | စောင့်နေတဲ့ဟာ signaled ဖြစ်ပြီ |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | APC ကြောင့် နိုးလာတယ် (bAlertable TRUE) |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — GetLastError() စစ် |

## dwMilliseconds

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ချက်ချင်း စစ်ပြီး ပြန် |
| `INFINITE` | `0xFFFFFFFF` | မပြီးမချင်း စောင့် |
