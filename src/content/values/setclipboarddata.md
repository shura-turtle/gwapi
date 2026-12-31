---
title: "SetClipboardData တန်ဖိုးများ"
api: "SetClipboardData"
slug_ref: "setclipboarddata"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uFormat (CF_*) — စံသတ်မှတ် format များ

| Name | Hex | Meaning |
|---|---|---|
| `CF_TEXT` | `1` | ANSI စာသား |
| `CF_BITMAP` | `2` | Bitmap ပုံ |
| `CF_METAFILEPICT` | `3` | Metafile ပုံ |
| `CF_SYLK` | `4` | Symbolic Link (spreadsheet) |
| `CF_DIF` | `5` | Data Interchange Format |
| `CF_TIFF` | `6` | TIFF ပုံ |
| `CF_OEMTEXT` | `7` | OEM code page စာသား |
| `CF_DIB` | `8` | Device-independent bitmap |
| `CF_PALETTE` | `9` | အရောင် palette |
| `CF_PENDATA` | `10` | Pen data |
| `CF_RIFF` | `11` | RIFF အသံ |
| `CF_WAVE` | `12` | WAV အသံ |
| `CF_UNICODETEXT` | `13` | Unicode စာသား — အသုံးအများဆုံး |
| `CF_ENHMETAFILE` | `14` | Enhanced metafile |
| `CF_HDROP` | `15` | ဖိုင်စာရင်း (Explorer က copy လုပ်တာ) |
| `CF_LOCALE` | `16` | ဘာသာစကား locale |
| `CF_DIBV5` | `17` | DIB version 5 |

## အထူး တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `CF_PRIVATEFIRST – CF_PRIVATELAST` | `0x0200 – 0x02FF` | ကိုယ့် program အတွက်ပဲ format များ |
| `CF_GDIOBJFIRST – CF_GDIOBJLAST` | `0x0300 – 0x03FF` | GDI object format များ |

