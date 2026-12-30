---
title: "GetTextMetricsW တန်ဖိုးများ"
api: "GetTextMetricsW"
slug_ref: "gettextmetricsw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TEXTMETRICW အရေးကြီး field များ

| Field | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| `tmHeight` | စာလုံး အမြင့် (ascent+descent) |
| `tmAscent` | Baseline အပေါ် အမြင့် |
| `tmDescent` | Baseline အောက် အမြင့် |
| `tmInternalLeading` | tmHeight ထဲမှာ ပါပြီးသား အကွာ |
| `tmExternalLeading` | စာကြောင်းကြား ထပ်ထည့်သင့်တဲ့ အကွာ |
| `tmAveCharWidth` | ပျမ်းမျှ စာလုံး အကျယ် |
| `tmMaxCharWidth` | အကျယ်ဆုံး စာလုံး အကျယ် |
| `tmWeight` | Font အထူ (FW_* 100-900) |
| `tmItalic / tmUnderlined / tmStruckOut` | စောင်း / အောက်မျဉ်း / ဖြတ်မျဉ်း ရှိမရှိ |
| `tmCharSet` | Charset (DEFAULT_CHARSET စသဖြင့်) |
| `tmPitchAndFamily` | Pitch + family flag |
