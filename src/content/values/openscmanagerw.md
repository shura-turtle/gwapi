---
title: "OpenSCManagerW တန်ဖိုးများ"
api: "OpenSCManagerW"
slug_ref: "openscmanagerw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — SC_MANAGER_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SC_MANAGER_CONNECT` | `0x0001` | SCM ကို ဆက်သွယ်ခွင့် |
| `SC_MANAGER_CREATE_SERVICE` | `0x0002` | Service အသစ် လုပ်ခွင့် |
| `SC_MANAGER_ENUMERATE_SERVICE` | `0x0004` | Service စာရင်း ကြည့်ခွင့် |
| `SC_MANAGER_LOCK` | `0x0008` | SCM database ကို lock ချခွင့် |
| `SC_MANAGER_QUERY_LOCK_STATUS` | `0x0010` | Lock အခြေအနေ မေးခွင့် |
| `SC_MANAGER_MODIFY_BOOT_CONFIG` | `0x0020` | Boot config ပြင်ခွင့် |
| `SC_MANAGER_ALL_ACCESS` | `0xF003F` | လုပ်ခွင့် အကုန် |

## ဆက်စပ် — SERVICE_* access rights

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
