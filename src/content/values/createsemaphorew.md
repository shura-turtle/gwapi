---
title: "CreateSemaphoreW တန်ဖိုးများ"
api: "CreateSemaphoreW"
slug_ref: "createsemaphorew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Access rights — EVENT_* / MUTEX_* / SEMAPHORE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EVENT_QUERY_STATE` | `0x0001` | Event အခြေအနေ မေးခွင့် |
| `EVENT_MODIFY_STATE` | `0x0002` | SetEvent/ResetEvent လုပ်ခွင့် |
| `EVENT_ALL_ACCESS` | `0x001F0003` | Event လုပ်ခွင့် အကုန် |
| `MUTEX_QUERY_STATE` | `0x0001` | Mutex အခြေအနေ မေးခွင့် |
| `MUTEX_MODIFY_STATE` | `0x0001` | Mutex ပြင်ခွင့် (တန်ဖိုးတူ) |
| `MUTEX_ALL_ACCESS` | `0x001F0001` | Mutex လုပ်ခွင့် အကုန် |
| `SEMAPHORE_QUERY_STATE` | `0x0001` | Semaphore အခြေအနေ မေးခွင့် |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | ReleaseSemaphore လုပ်ခွင့် |
| `SEMAPHORE_ALL_ACCESS` | `0x001F0003` | Semaphore လုပ်ခွင့် အကုန် |
| `SYNCHRONIZE` | `0x00100000` | စောင့်ခွင့် |
| `DELETE` | `0x00010000` | ဖျက်ခွင့် |
| `READ_CONTROL` | `0x00020000` | Security descriptor ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | ခွင့်ပြုစာရင်း ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | ပိုင်ရှင် ပြောင်းခွင့် |

## Create flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CREATE_EVENT_MANUAL_RESET` | `0x00000001` | Manual-reset event (ResetEvent မလုပ်မချင်း signaled ဆက်ဖြစ်) |
| `CREATE_EVENT_INITIAL_SET` | `0x00000002` | အစမှာ signaled အဖြစ် စတယ် |
| `CREATE_MUTEX_INITIAL_OWNER` | `0x00000001` | ဖန်တီးသူက mutex ပိုင်ရှင် ဖြစ်တယ် |
| `CREATE_SEMAPHORE_INITIAL_COUNT` | `—` | dwInitialCount parameter နဲ့ ပေးရတာ၊ flag မဟုတ်ဘူး |
