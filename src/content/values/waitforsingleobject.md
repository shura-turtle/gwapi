---
title: "WaitForSingleObject တန်ဖိုးများ"
api: "WaitForSingleObject"
slug_ref: "waitforsingleobject"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — စောင့်တဲ့ အဖြေ အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WAIT_OBJECT_0` | `0x00000000 (0)` | စောင့်နေတဲ့ဟာ ပြီးသွားပြီ / signaled ဖြစ်ပြီ |
| `WAIT_ABANDONED` | `0x00000080 (128)` | Mutex ပိုင်ရှင် thread က မလွှတ်ဘဲ သေသွားတယ် — mutex က ကိုယ့်ဆီ ရောက်လာပေမယ့် data ပျက်နေနိုင်တယ် |
| `WAIT_IO_COMPLETION` | `0x000000C0 (192)` | APC / I/O completion ကြောင့် နိုးလာတယ် (Ex version တွေပဲ) |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ၊ မပြီးသေးဘူး |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — GetLastError() နဲ့ စစ် |

## dwMilliseconds — စောင့်မယ့် အချိန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | ချက်ချင်း စစ်ပြီး ပြန် (poll) |
| `INFINITE` | `0xFFFFFFFF` | မပြီးမချင်း စောင့် |
