---
title: "WTSEnumerateSessionsW တန်ဖိုးများ"
api: "WTSEnumerateSessionsW"
slug_ref: "wtsenumeratesessionsw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## State — WTS_CONNECTSTATE_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `WTSActive` | `0` | User logon ဝင်ထားပြီး အခု သုံးနေတယ် |
| `WTSConnected` | `1` | Client ချိတ်ထားပေမယ့် logon မဝင်ရသေးဘူး |
| `WTSConnectQuery` | `2` | ချိတ်ဖို့ မေးနေတဲ့ အဆင့် |
| `WTSShadow` | `3` | တခြား session ကို shadow (ကြည့်/ထိန်း) လုပ်နေတယ် |
| `WTSDisconnected` | `4` | ချိတ်ဆက်မှု ပြတ်သွားပေမယ့် session က ကျန်နေသေးတယ် |
| `WTSIdle` | `5` | Client စောင့်နေတယ် |
| `WTSListen` | `6` | ချိတ်ဆက်မှု အသစ် စောင့်နေတယ် |
| `WTSReset` | `7` | Session ကို reset လုပ်နေတယ် |
| `WTSDown` | `8` | Session ကျနေတယ် |
| `WTSInit` | `9` | Session စတင်နေတယ် |

## WTS_SESSION_INFOW field တွေ

| Name | Hex | Meaning |
|---|---|---|
| `SessionId` | `DWORD` | Session နံပါတ် (0 = services) |
| `pWinStationName` | `LPWSTR` | WinStation နာမည် — ဥပမာ Console, RDP-Tcp#0, Services |
| `State` | `WTS_CONNECTSTATE_CLASS` | အပေါ်က အခြေအနေ တန်ဖိုး |
| `WTS_CURRENT_SERVER_HANDLE` | `NULL` | ဒီစက်ကိုပဲ ဆိုလိုတဲ့ hServer တန်ဖိုး |
