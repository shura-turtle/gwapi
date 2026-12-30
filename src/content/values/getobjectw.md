---
title: "GetObjectW တန်ဖိုးများ"
api: "GetObjectW"
slug_ref: "getobjectw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Object အမျိုးအစားအလိုက် struct

| Object | Struct | အရေးကြီး field |
|---|---|---|
| Bitmap | `BITMAP` | bmWidth, bmHeight, bmBitsPixel |
| Pen | `LOGPEN` | lopnStyle, lopnWidth, lopnColor |
| Brush | `LOGBRUSH` | lbStyle, lbColor, lbHatch |
| Font | `LOGFONTW` | lfHeight, lfWeight, lfFaceName |
| Palette | `WORD` (အရေအတွက်) | entry အရေအတွက် |

## Object type (GetObjectType က ပြန်တာ)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `OBJ_PEN` | `0x1 (1)` | Pen |
| `OBJ_BRUSH` | `0x2 (2)` | Brush |
| `OBJ_DC` | `0x3 (3)` | DC |
| `OBJ_METADC` | `0x4 (4)` | Metafile DC |
| `OBJ_PAL` | `0x5 (5)` | Palette |
| `OBJ_FONT` | `0x6 (6)` | Font |
| `OBJ_BITMAP` | `0x7 (7)` | Bitmap |
| `OBJ_REGION` | `0x8 (8)` | Region |
| `OBJ_METAFILE` | `0x9 (9)` | Metafile |
| `OBJ_MEMDC` | `0xA (10)` | Memory DC |
| `OBJ_EXTPEN` | `0xB (11)` | Extended pen |
| `OBJ_ENHMETADC` | `0xC (12)` | Enhanced metafile DC |
| `OBJ_ENHMETAFILE` | `0xD (13)` | Enhanced metafile |
| `OBJ_COLORSPACE` | `0xE (14)` | Color space |
