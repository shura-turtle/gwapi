---
title: "SetLocalTime တန်ဖိုးများ"
api: "SetLocalTime"
slug_ref: "setlocaltime"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## SYSTEMTIME field များ

| Field | တန်ဖိုး အပိုင်းအခြား | အဓိပ္ပာယ် |
|---|---|---|
| `wYear` | 1601 – 30827 | နှစ် |
| `wMonth` | 1 – 12 | လ |
| `wDayOfWeek` | 0 – 6 | 0=တနင်္ဂနွေ … 6=စနေ |
| `wDay` | 1 – 31 | ရက် |
| `wHour` | 0 – 23 | နာရီ |
| `wMinute` | 0 – 59 | မိနစ် |
| `wSecond` | 0 – 59 | စက္ကန့် |
| `wMilliseconds` | 0 – 999 | Millisecond |

## FILETIME

| အချက် | တန်ဖိုး |
|---|---|
| စမှတ် (epoch) | 1601-01-01 00:00:00 UTC |
| တစ်ယူနစ် | 100 nanosecond = 0.0000001 စက္ကန့် |
| 1 စက္ကန့် | 10,000,000 ယူနစ် |
| 1 ရက် | 864,000,000,000 ယူနစ် |

| Error | Hex | အဓိပ္ပာယ် |
|---|---|---|
| `ERROR_PRIVILEGE_NOT_HELD` | `0x522 (1314)` | SE_SYSTEMTIME_NAME privilege မရှိဘူး (admin မဟုတ်) |
| `ERROR_INVALID_PARAMETER` | `0x57 (87)` | ရက်စွဲ/အချိန် မမှန်ဘူး |
