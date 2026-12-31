---
title: "SetClipboardData values"
api: "SetClipboardData"
slug_ref: "setclipboarddata"
---

All the values used on this page are collected here — no need to look anywhere else.

## uFormat (CF_*) — standard formats

| Name | Hex | Meaning |
|---|---|---|
| `CF_TEXT` | `1` | ANSI text |
| `CF_BITMAP` | `2` | Bitmap image |
| `CF_METAFILEPICT` | `3` | Metafile picture |
| `CF_SYLK` | `4` | Symbolic Link (spreadsheet) |
| `CF_DIF` | `5` | Data Interchange Format |
| `CF_TIFF` | `6` | TIFF image |
| `CF_OEMTEXT` | `7` | OEM code page text |
| `CF_DIB` | `8` | Device-independent bitmap |
| `CF_PALETTE` | `9` | Color palette |
| `CF_PENDATA` | `10` | Pen data |
| `CF_RIFF` | `11` | RIFF audio |
| `CF_WAVE` | `12` | WAV audio |
| `CF_UNICODETEXT` | `13` | Unicode text — the most used |
| `CF_ENHMETAFILE` | `14` | Enhanced metafile |
| `CF_HDROP` | `15` | File list (copied from Explorer) |
| `CF_LOCALE` | `16` | Language locale |
| `CF_DIBV5` | `17` | DIB version 5 |

## Special values

| Name | Hex | Meaning |
|---|---|---|
| `CF_PRIVATEFIRST – CF_PRIVATELAST` | `0x0200 – 0x02FF` | Formats private to your program |
| `CF_GDIOBJFIRST – CF_GDIOBJLAST` | `0x0300 – 0x03FF` | GDI object formats |

