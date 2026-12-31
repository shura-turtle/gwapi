---
title: "WaitForMultipleObjectsEx တန်ဖိုးများ"
api: "WaitForMultipleObjectsEx"
slug_ref: "waitformultipleobjectsex"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0 + i` | i နံပါတ် handle signaled ဖြစ်ပြီ (bWaitAll FALSE) |
| `WAIT_ABANDONED_0 + i` | `0x80 + i` | i နံပါတ် mutex ပိုင်ရှင် မလွှတ်ဘဲ သေသွားတယ် |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | APC ကြောင့် နိုးလာတယ် |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — GetLastError() စစ် |

## ကန့်သတ်ချက်

| Name | Hex | Meaning |
|---|---|---|
| `MAXIMUM_WAIT_OBJECTS` | `64` | Handle အများဆုံး အရေအတွက် |
| `INFINITE` | `0xFFFFFFFF` | မပြီးမချင်း စောင့် |
