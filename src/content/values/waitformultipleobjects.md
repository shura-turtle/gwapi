---
title: "WaitForMultipleObjects တန်ဖိုးများ"
api: "WaitForMultipleObjects"
slug_ref: "waitformultipleobjects"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — စောင့်တဲ့ အဖြေ အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0x00000000 + i` | i နံပါတ် object ပြီးသွားပြီ (bWaitAll = FALSE ဆိုရင်) |
| `WAIT_ABANDONED_0 + i` | `0x00000080 + i` | i နံပါတ် mutex က abandoned ဖြစ်နေတယ် |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | APC/I/O completion ကြောင့် နိုးလာတယ် (Ex version ပဲ) |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — GetLastError() နဲ့ စစ် |

## Parameter တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MAXIMUM_WAIT_OBJECTS` | `0x40 (64)` | တစ်ခါတည်း စောင့်နိုင်တဲ့ object အများဆုံး |
| `INFINITE` | `0xFFFFFFFF` | dwMilliseconds မှာ ပေးရင် မပြီးမချင်း စောင့် |
| `bWaitAll = TRUE` | `0x1` | Object အကုန် ပြီးမှ ပြန် |
| `bWaitAll = FALSE` | `0x0` | တစ်ခုခု ပြီးတာနဲ့ ပြန် |
