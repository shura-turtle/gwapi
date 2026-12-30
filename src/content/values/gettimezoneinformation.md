---
title: "GetTimeZoneInformation တန်ဖိုးများ"
api: "GetTimeZoneInformation"
slug_ref: "gettimezoneinformation"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return တန်ဖိုး — TIME_ZONE_ID_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TIME_ZONE_ID_UNKNOWN` | `0x00000000 (0)` | DST မသုံးဘူး / မသိဘူး (မြန်မာ ဒီဟာ) |
| `TIME_ZONE_ID_STANDARD` | `0x00000001 (1)` | အခု standard အချိန်မှာ ရှိနေတယ် |
| `TIME_ZONE_ID_DAYLIGHT` | `0x00000002 (2)` | အခု daylight saving အချိန်မှာ ရှိနေတယ် |
| `TIME_ZONE_ID_INVALID` | `0xFFFFFFFF (-1)` | ကျသွားတယ် — GetLastError စစ် |

## TIME_ZONE_INFORMATION field များ

| Field | အဓိပ္ပာယ် |
|---|---|
| `Bias` | UTC နဲ့ ကွာတဲ့ မိနစ်။ မြန်မာ UTC+06:30 ဆို Bias = -390 (သတိ: လက္ခဏာ ပြောင်းပြန်) |
| `StandardName` | ဥပမာ L"Myanmar Standard Time" |
| `StandardDate` | Standard အချိန် စတဲ့ ရက် (SYSTEMTIME) |
| `StandardBias` | Standard ကာလမှာ ထပ်ပေါင်းတဲ့ မိနစ် (များသောအားဖြင့် 0) |
| `DaylightName` | Daylight အချိန် နာမည် |
| `DaylightDate` | Daylight စတဲ့ ရက် |
| `DaylightBias` | Daylight ကာလမှာ ထပ်ပေါင်းတဲ့ မိနစ် (များသောအားဖြင့် -60) |
