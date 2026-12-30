---
title: "NtCreateThreadEx တန်ဖိုးများ"
api: "NtCreateThreadEx"
slug_ref: "ntcreatethreadex"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwCreationFlags — thread ဖန်တီးတဲ့ flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | ချက်ချင်း run တယ် |
| `CREATE_SUSPENDED` | `0x00000004` | ရပ်ထားပြီး စတယ် — ResumeThread မှ run |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize က reserve အရွယ် (commit မဟုတ်) |

## CreateFlags — NT thread flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_CREATE_FLAGS_CREATE_SUSPENDED` | `0x00000001` | ရပ်ထားပြီး စတယ် |
| `THREAD_CREATE_FLAGS_SKIP_THREAD_ATTACH` | `0x00000002` | DLL thread-attach အသိပေးတာ ကျော် |
| `THREAD_CREATE_FLAGS_HIDE_FROM_DEBUGGER` | `0x00000004` | Debugger ကနေ ဖျောက်ထား |
| `THREAD_CREATE_FLAGS_LOADER_WORKER` | `0x00000010` | Loader worker thread |
| `THREAD_CREATE_FLAGS_SKIP_LOADER_INIT` | `0x00000020` | Loader init ကျော် |
| `THREAD_CREATE_FLAGS_BYPASS_PROCESS_FREEZE` | `0x00000040` | Process freeze ကို ကျော် |
