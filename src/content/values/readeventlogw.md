---
title: "ReadEventLogW တန်ဖိုးများ"
api: "ReadEventLogW"
slug_ref: "readeventlogw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwReadFlags တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `EVENTLOG_SEQUENTIAL_READ` | `0x0001` | ဆက်တိုက် ဖတ် (နေရာမှတ်ထားတဲ့နေရာက ဆက်) |
| `EVENTLOG_SEEK_READ` | `0x0002` | dwRecordOffset ပေးတဲ့ record က စဖတ် |
| `EVENTLOG_FORWARDS_READ` | `0x0004` | အဟောင်းကနေ အသစ်ဘက် ဖတ် |
| `EVENTLOG_BACKWARDS_READ` | `0x0008` | အသစ်ကနေ အဟောင်းဘက် ဖတ် |

## EVENTLOGRECORD field အဓိကများ

| Name | Hex | Meaning |
|---|---|---|
| `Length` | `DWORD` | ဒီ record တစ်ခုလုံး အရွယ် (byte) — နောက် record ခုန်ဖို့ |
| `RecordNumber` | `DWORD` | Record နံပါတ် |
| `TimeGenerated` | `DWORD` | Event ဖြစ်တဲ့ အချိန် (Unix time) |
| `EventID` | `DWORD` | Event ID (အောက် 16-bit က အဓိက နံပါတ်) |
| `EventType` | `WORD` | အမျိုးအစား — error/warning/information စသည် |
| `NumStrings` | `WORD` | ပါတဲ့ စာသား အရေအတွက် |
| `StringOffset` | `DWORD` | စာသားတွေ စတဲ့နေရာ (record အစကနေ offset) |
| `UserSidOffset / UserSidLength` | `DWORD` | ဘယ် user လဲ ပြတဲ့ SID နေရာ/အရွယ် |
| `DataOffset / DataLength` | `DWORD` | Raw data နေရာ/အရွယ် |

ပုံမှန် တွဲပုံ — အသစ်ဆုံးက စဖတ်ချင်ရင် `EVENTLOG_BACKWARDS_READ | EVENTLOG_SEQUENTIAL_READ`။ Flag နှစ်ခုထဲက တစ်ခုစီ (SEQUENTIAL/SEEK ထဲက တစ်ခု၊ FORWARDS/BACKWARDS ထဲက တစ်ခု) မဖြစ်မနေ ပါရတယ်။
