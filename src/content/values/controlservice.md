---
title: "ControlService တန်ဖိုးများ"
api: "ControlService"
slug_ref: "controlservice"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwControl — SERVICE_CONTROL_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_CONTROL_STOP` | `0x1 (1)` | ရပ်ခိုင်း |
| `SERVICE_CONTROL_PAUSE` | `0x2 (2)` | ခဏရပ်ခိုင်း |
| `SERVICE_CONTROL_CONTINUE` | `0x3 (3)` | ပြန်စခိုင်း |
| `SERVICE_CONTROL_INTERROGATE` | `0x4 (4)` | အခြေအနေ ပြန်ပြောခိုင်း |
| `SERVICE_CONTROL_SHUTDOWN` | `0x5 (5)` | စက်ပိတ်တော့မယ် အသိပေး |
| `SERVICE_CONTROL_PARAMCHANGE` | `0x6 (6)` | Parameter ပြောင်းသွားပြီ |
| `SERVICE_CONTROL_NETBINDADD` | `0x7 (7)` | Network binding အသစ် ထည့်ပြီ |
| `SERVICE_CONTROL_NETBINDREMOVE` | `0x8 (8)` | Network binding ဖြုတ်ပြီ |
| `SERVICE_CONTROL_NETBINDENABLE` | `0x9 (9)` | Network binding ဖွင့်ပြီ |
| `SERVICE_CONTROL_NETBINDDISABLE` | `0xA (10)` | Network binding ပိတ်ပြီ |
| `SERVICE_CONTROL_DEVICEEVENT` | `0xB (11)` | Device အဖြစ်အပျက် |
| `SERVICE_CONTROL_HARDWAREPROFILECHANGE` | `0xC (12)` | Hardware profile ပြောင်းပြီ |
| `SERVICE_CONTROL_POWEREVENT` | `0xD (13)` | Power အဖြစ်အပျက် (sleep/wake) |
| `SERVICE_CONTROL_SESSIONCHANGE` | `0xE (14)` | Session ပြောင်းပြီ (logon/logoff) |
| `SERVICE_CONTROL_PRESHUTDOWN` | `0xF (15)` | စက်မပိတ်ခင် ကြိုအသိပေး |
| `SERVICE_CONTROL_TIMECHANGE` | `0x10 (16)` | System အချိန် ပြောင်းပြီ |
| `SERVICE_CONTROL_TRIGGEREVENT` | `0x20 (32)` | Trigger အဖြစ်အပျက် |
| `128 – 255` | `0x80 – 0xFF` | ကိုယ်ပိုင် user-defined control code များ |

## အဖြေ SERVICE_STATUS.dwCurrentState — SERVICE_* အခြေအနေ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_STOPPED` | `0x1 (1)` | ရပ်နေတယ် |
| `SERVICE_START_PENDING` | `0x2 (2)` | စနေတုန်း |
| `SERVICE_STOP_PENDING` | `0x3 (3)` | ရပ်နေတုန်း |
| `SERVICE_RUNNING` | `0x4 (4)` | Run နေတယ် |
| `SERVICE_CONTINUE_PENDING` | `0x5 (5)` | ပြန်စနေတုန်း |
| `SERVICE_PAUSE_PENDING` | `0x6 (6)` | ခဏရပ်နေတုန်း |
| `SERVICE_PAUSED` | `0x7 (7)` | ခဏရပ်ထားတယ် |
