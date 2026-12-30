---
title: "CreateServiceW တန်ဖိုးများ"
api: "CreateServiceW"
slug_ref: "createservicew"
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

## dwServiceType — SERVICE_* အမျိုးအစား အကုန်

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

## dwStartType — စတင်ပုံ အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_BOOT_START` | `0x0 (0)` | Boot loader က စတယ် (driver ပဲ) |
| `SERVICE_SYSTEM_START` | `0x1 (1)` | Kernel စတင်ချိန်မှာ စတယ် (driver ပဲ) |
| `SERVICE_AUTO_START` | `0x2 (2)` | စက်ဖွင့်တိုင်း အလိုအလျောက် စတယ် |
| `SERVICE_DEMAND_START` | `0x3 (3)` | လိုမှ / လက်နဲ့ စတယ် (manual) |
| `SERVICE_DISABLED` | `0x4 (4)` | ပိတ်ထားတယ် — စလို့မရ |

Delayed auto-start က start type မဟုတ်ဘူး — ChangeServiceConfig2W ရဲ့ `SERVICE_CONFIG_DELAYED_AUTO_START_INFO` (3) နဲ့ သီးခြား သတ်မှတ်ရတာ။

## dwErrorControl — စမရရင် ဘာလုပ်မလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SERVICE_ERROR_IGNORE` | `0x0 (0)` | မစရလည်း လျစ်လျူရှု၊ ဆက်သွား |
| `SERVICE_ERROR_NORMAL` | `0x1 (1)` | မစရရင် မှတ်တမ်းတင်၊ ဆက်သွား (ပုံမှန်) |
| `SERVICE_ERROR_SEVERE` | `0x2 (2)` | မစရရင် နောက်ဆုံး ကောင်းတဲ့ config နဲ့ ပြန်စ |
| `SERVICE_ERROR_CRITICAL` | `0x3 (3)` | မစရရင် စက်ကို ရပ်ပစ် (bugcheck) |
