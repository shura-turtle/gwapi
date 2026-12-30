---
title: "CreateDIBSection တန်ဖိုးများ"
api: "CreateDIBSection"
slug_ref: "createdibsection"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## BITMAPINFOHEADER အရေးကြီး field

| Field | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| `biSize` | `sizeof(BITMAPINFOHEADER)` = 40 |
| `biWidth` | အကျယ် pixel |
| `biHeight` | အမြင့် — အနှုတ် ဆို top-down |
| `biPlanes` | 1 အမြဲ |
| `biBitCount` | Pixel တစ်ခုကို bit — 32 က အသုံးအများဆုံး (BGRA) |
| `biCompression` | BI_RGB (0) = မချုံ့ဘူး |
| `biSizeImage` | BI_RGB ဆို 0 ထားလို့ရတယ် |

## တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | အရောင်ဇယားက RGB တန်ဖိုး |
| `DIB_PAL_COLORS` | `0x1 (1)` | အရောင်ဇယားက palette index |
| `BI_RGB` | `0x0 (0)` | မချုံ့ဘူး |
| `BI_RLE8` | `0x1 (1)` | RLE 8-bit ချုံ့ |
| `BI_RLE4` | `0x2 (2)` | RLE 4-bit ချုံ့ |
| `BI_BITFIELDS` | `0x3 (3)` | Bit mask နဲ့ format ဖော်ပြ |
| `BI_JPEG` | `0x4 (4)` | JPEG (printer အတွက်) |
| `BI_PNG` | `0x5 (5)` | PNG (printer အတွက်) |
