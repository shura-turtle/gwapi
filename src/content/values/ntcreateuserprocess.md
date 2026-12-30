---
title: "NtCreateUserProcess တန်ဖိုးများ"
api: "NtCreateUserProcess"
slug_ref: "ntcreateuserprocess"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ProcessFlags / ThreadFlags အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PROCESS_CREATE_FLAGS_BREAKAWAY` | `0x00000001` | Job ကနေ လွတ်ထွက် |
| `PROCESS_CREATE_FLAGS_NO_DEBUG_INHERIT` | `0x00000002` | Debug မဆက်ခံနဲ့ |
| `PROCESS_CREATE_FLAGS_INHERIT_HANDLES` | `0x00000004` | Handle တွေ ဆက်ခံ |
| `PROCESS_CREATE_FLAGS_OVERRIDE_ADDRESS_SPACE` | `0x00000008` | Address space override |
| `PROCESS_CREATE_FLAGS_LARGE_PAGES` | `0x00000010` | Large page သုံး |
| `THREAD_CREATE_FLAGS_CREATE_SUSPENDED` | `0x00000001` | Thread ရပ်ထားပြီး စ |
| `THREAD_CREATE_FLAGS_SKIP_THREAD_ATTACH` | `0x00000002` | DLL attach ကျော် |
| `THREAD_CREATE_FLAGS_HIDE_FROM_DEBUGGER` | `0x00000004` | Debugger ကနေ ဖျောက် |
