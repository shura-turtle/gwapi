---
title: "RtlGetVersion တန်ဖိုးများ"
api: "RtlGetVersion"
slug_ref: "rtlgetversion"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## RTL_OSVERSIONINFOW field များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `dwOSVersionInfoSize` | `ULONG` | Struct အရွယ် — ကြိုဖြည့်ရတယ် |
| `dwMajorVersion` | `ULONG` | 10 = Windows 10/11, 6 = Vista/7/8 |
| `dwMinorVersion` | `ULONG` | 0 = Win10/11, 1 = Win7, 2 = Win8, 3 = Win8.1 |
| `dwBuildNumber` | `ULONG` | Build နံပါတ် (ဥပမာ 22631 = Win11 23H2) |
| `dwPlatformId` | `ULONG` | 2 = NT platform |
| `szCSDVersion` | `WCHAR[128]` | Service pack စာသား |

## Version နံပါတ် အဓိပ္ပာယ်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `10.0` | `—` | Windows 10 / 11 (build နဲ့ ခွဲရတယ်) |
| `6.3` | `—` | Windows 8.1 |
| `6.2` | `—` | Windows 8 |
| `6.1` | `—` | Windows 7 |
| `6.0` | `—` | Windows Vista |
