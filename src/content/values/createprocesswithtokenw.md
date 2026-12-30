---
title: "CreateProcessWithTokenW တန်ဖိုးများ"
api: "CreateProcessWithTokenW"
slug_ref: "createprocesswithtokenw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwLogonFlags — LOGON_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `LOGON_WITH_PROFILE` | `0x00000001` | Token ပိုင်ရှင် user ရဲ့ profile (HKCU registry) ကိုပါ load လုပ်ပေး |
| `LOGON_NETCREDENTIALS_ONLY` | `0x00000002` | Process က token အဖြစ်နဲ့ run ပေမယ့် network ဝင်တဲ့အခါ token ရဲ့ credential ကိုပဲ သုံးတယ် (runas /netonly ပုံစံ) |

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

## hToken မှာ လိုတဲ့ access — TOKEN_* တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | ဒီ token ကို process ရဲ့ primary token အဖြစ် တပ်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ကို ပွားယူခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် |
