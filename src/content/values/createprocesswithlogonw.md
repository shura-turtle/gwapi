---
title: "CreateProcessWithLogonW တန်ဖိုးများ"
api: "CreateProcessWithLogonW"
slug_ref: "createprocesswithlogonw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwLogonFlags — LOGON_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `LOGON_WITH_PROFILE` | `0x00000001` | User ရဲ့ profile (registry hive, environment) ကိုပါ load လုပ်ပေး။ HKCU လိုတဲ့ program တွေအတွက် လိုတယ်။ နည်းနည်း ပိုကြာတယ် |
| `LOGON_NETCREDENTIALS_ONLY` | `0x00000002` | Process က ကိုယ့်အဖြစ်နဲ့ပဲ run တယ်၊ network ဝင်တဲ့အခါမှ ပေးထားတဲ့ account သုံးတယ်။ Password မှန်မမှန် စစ်မပေးဘူး — network သုံးတဲ့အခါမှ သိရတယ် |

နှစ်ခုလုံး တစ်ပြိုင်တည်း သုံးလို့ မရဘူး။

## dwCreationFlags — ဒီ API မှာ သုံးလို့ရတဲ့ CREATE_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `CREATE_SUSPENDED` | `0x00000004` | Main thread ကို ရပ်ထားပြီး စတယ် — ResumeThread မှ run မယ် |
| `CREATE_NEW_CONSOLE` | `0x00000010` | Console window အသစ် ဖွင့်ပေး |
| `CREATE_NEW_PROCESS_GROUP` | `0x00000200` | Process group အသစ် (Ctrl+C signal သီးခြား) |
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | lpEnvironment block က Unicode (UTF-16) |
| `CREATE_SEPARATE_WOW_VDM` | `0x00000800` | 16-bit program အတွက် သီးခြား VDM (ခေတ်ဟောင်း) |
| `CREATE_DEFAULT_ERROR_MODE` | `0x04000000` | Error dialog တွေ ပုံမှန်အတိုင်း ပြပါ |

ဒီ API က CreateProcessW လောက် flag အစုံမရဘူး — အပေါ်က စာရင်းပဲ တရားဝင် သုံးလို့ရတယ်။ Priority class flag တွေ ဒီမှာ မရဘူး။
