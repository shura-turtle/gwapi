---
title: "EnumServicesStatusExW တန်ဖိုးများ"
api: "EnumServicesStatusExW"
slug_ref: "enumservicesstatusexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwCurrentState — SERVICE_* အခြေအနေ အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_STOPPED` | `0x1 (1)` | ရပ်နေတယ် |
| `SERVICE_START_PENDING` | `0x2 (2)` | စနေတုန်း |
| `SERVICE_STOP_PENDING` | `0x3 (3)` | ရပ်နေတုန်း |
| `SERVICE_RUNNING` | `0x4 (4)` | Run နေတယ် |
| `SERVICE_CONTINUE_PENDING` | `0x5 (5)` | ပြန်စနေတုန်း |
| `SERVICE_PAUSE_PENDING` | `0x6 (6)` | ခဏရပ်နေတုန်း |
| `SERVICE_PAUSED` | `0x7 (7)` | ခဏရပ်ထားတယ် |

## dwControlsAccepted — SERVICE_ACCEPT_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_ACCEPT_STOP` | `0x0001` | STOP control လက်ခံတယ် |
| `SERVICE_ACCEPT_PAUSE_CONTINUE` | `0x0002` | PAUSE/CONTINUE လက်ခံတယ် |
| `SERVICE_ACCEPT_SHUTDOWN` | `0x0004` | SHUTDOWN အသိပေးတာ လက်ခံတယ် |
| `SERVICE_ACCEPT_PARAMCHANGE` | `0x0008` | PARAMCHANGE လက်ခံတယ် |
| `SERVICE_ACCEPT_NETBINDCHANGE` | `0x0010` | Network binding ပြောင်းတာ လက်ခံတယ် |
| `SERVICE_ACCEPT_HARDWAREPROFILECHANGE` | `0x0020` | Hardware profile ပြောင်းတာ လက်ခံတယ် |
| `SERVICE_ACCEPT_POWEREVENT` | `0x0040` | Power အဖြစ်အပျက် လက်ခံတယ် |
| `SERVICE_ACCEPT_SESSIONCHANGE` | `0x0080` | Session ပြောင်းတာ လက်ခံတယ် |
| `SERVICE_ACCEPT_PRESHUTDOWN` | `0x0100` | PRESHUTDOWN လက်ခံတယ် |
| `SERVICE_ACCEPT_TIMECHANGE` | `0x0200` | အချိန်ပြောင်းတာ လက်ခံတယ် |
| `SERVICE_ACCEPT_TRIGGEREVENT` | `0x0400` | Trigger အဖြစ်အပျက် လက်ခံတယ် |
| `SERVICE_ACCEPT_USER_LOGOFF` | `0x0800` | User logoff လက်ခံတယ် |

## dwServiceType — SERVICE_* အမျိုးအစား

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_KERNEL_DRIVER` | `0x00000001` | Kernel driver |
| `SERVICE_FILE_SYSTEM_DRIVER` | `0x00000002` | File system driver |
| `SERVICE_ADAPTER` | `0x00000004` | Adapter (ခေတ်ဟောင်း) |
| `SERVICE_RECOGNIZER_DRIVER` | `0x00000008` | Recognizer driver |
| `SERVICE_DRIVER` | `0x0000000B` | Driver အမျိုးအစား အကုန် ပေါင်း |
| `SERVICE_WIN32_OWN_PROCESS` | `0x00000010` | ကိုယ်ပိုင် process နဲ့ run တဲ့ service (အသုံးအများဆုံး) |
| `SERVICE_WIN32_SHARE_PROCESS` | `0x00000020` | Process တစ်ခုကို service အများကြီး မျှသုံးတယ် (svchost လို) |
| `SERVICE_WIN32` | `0x00000030` | Win32 service နှစ်မျိုးလုံး ပေါင်း |
| `SERVICE_USER_SERVICE` | `0x00000040` | User service |
| `SERVICE_USERSERVICE_INSTANCE` | `0x00000080` | User service instance |
| `SERVICE_INTERACTIVE_PROCESS` | `0x00000100` | Desktop နဲ့ ဆက်သွယ်ခွင့်ရ (session 0 isolation ကြောင့် ခေတ်ဟောင်း) |
| `SERVICE_PKG_SERVICE` | `0x00000400` | Package service |
