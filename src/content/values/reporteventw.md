---
title: "ReportEventW တန်ဖိုးများ"
api: "ReportEventW"
slug_ref: "reporteventw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## wType event အမျိုးအစားများ

| Name | Hex | Meaning |
|---|---|---|
| `EVENTLOG_SUCCESS` | `0x0000` | အောင်မြင်တဲ့ event |
| `EVENTLOG_ERROR_TYPE` | `0x0001` | Error — အနီ အမှားအမှတ် |
| `EVENTLOG_WARNING_TYPE` | `0x0002` | Warning — အဝါ သတိပေး |
| `EVENTLOG_INFORMATION_TYPE` | `0x0004` | Information — ပုံမှန် အချက်အလက် |
| `EVENTLOG_AUDIT_SUCCESS` | `0x0008` | Audit အောင်မြင် (Security log အတွက်) |
| `EVENTLOG_AUDIT_FAILURE` | `0x0010` | Audit ကျရှုံး (Security log အတွက်) |
