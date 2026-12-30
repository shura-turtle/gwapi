---
title: "SetThreadPriority တန်ဖိုးများ"
api: "SetThreadPriority"
slug_ref: "setthreadpriority"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nPriority — THREAD_PRIORITY_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_PRIORITY_IDLE` | `0xFFFFFFF1 (-15)` | အနိမ့်ဆုံး |
| `THREAD_PRIORITY_LOWEST` | `0xFFFFFFFE (-2)` | အနိမ့် |
| `THREAD_PRIORITY_BELOW_NORMAL` | `0xFFFFFFFF (-1)` | ပုံမှန်ထက် နိမ့် |
| `THREAD_PRIORITY_NORMAL` | `0x0 (0)` | ပုံမှန် |
| `THREAD_PRIORITY_ABOVE_NORMAL` | `0x1 (1)` | ပုံမှန်ထက် မြင့် |
| `THREAD_PRIORITY_HIGHEST` | `0x2 (2)` | အမြင့် |
| `THREAD_PRIORITY_TIME_CRITICAL` | `0xF (15)` | အမြင့်ဆုံး — သတိထား |
| `THREAD_MODE_BACKGROUND_BEGIN` | `0x00010000` | Background mode စ |
| `THREAD_MODE_BACKGROUND_END` | `0x00020000` | Background mode ပြီး |
