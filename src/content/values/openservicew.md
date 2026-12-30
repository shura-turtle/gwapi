---
title: "OpenServiceW တန်ဖိုးများ"
api: "OpenServiceW"
slug_ref: "openservicew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — SERVICE_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_QUERY_CONFIG` | `0x0001` | Service config မေးခွင့် |
| `SERVICE_CHANGE_CONFIG` | `0x0002` | Config ပြင်ခွင့် |
| `SERVICE_QUERY_STATUS` | `0x0004` | အခြေအနေ မေးခွင့် |
| `SERVICE_ENUMERATE_DEPENDENTS` | `0x0008` | မှီခိုနေတဲ့ service စာရင်း ကြည့်ခွင့် |
| `SERVICE_START` | `0x0010` | Service စခွင့် |
| `SERVICE_STOP` | `0x0020` | Service ရပ်ခွင့် |
| `SERVICE_PAUSE_CONTINUE` | `0x0040` | ခဏရပ်/ပြန်စခွင့် |
| `SERVICE_INTERROGATE` | `0x0080` | အခြေအနေ အတင်းမေးခွင့် |
| `SERVICE_USER_DEFINED_CONTROL` | `0x0100` | ကိုယ်ပိုင် control code ပို့ခွင့် |
| `SERVICE_ALL_ACCESS` | `0xF01FF` | လုပ်ခွင့် အကုန် |
| `DELETE` | `0x00010000` | Service ဖျက်ခွင့် |
| `READ_CONTROL` | `0x00020000` | Security descriptor ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | ခွင့်ပြုစာရင်း ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | ပိုင်ရှင် ပြောင်းခွင့် |
