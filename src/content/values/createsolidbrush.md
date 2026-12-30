---
title: "CreateSolidBrush တန်ဖိုးများ"
api: "CreateSolidBrush"
slug_ref: "createsolidbrush"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## COLORREF — အရောင် တန်ဖိုး

`RGB(r,g,b)` macro နဲ့ ဆောက်တယ် — တန်ဖိုးက `0x00BBGGRR` (အနီက အောက်ဆုံး byte)။ ဥပမာ `RGB(255,0,0)` = `0x000000FF` အနီ၊ `RGB(0,0,255)` = `0x00FF0000` အပြာ။ HTML အရောင် `#RRGGBB` နဲ့ byte အစဉ် ပြောင်းပြန် ဖြစ်နေတာ သတိထား။

## Brush အမျိုးအစား (LOGBRUSH.lbStyle မှာ သုံး — CreateBrushIndirect အတွက်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `BS_SOLID` | `0x0 (0)` | အပြည့်ဖြည့် |
| `BS_NULL / BS_HOLLOW` | `0x1 (1)` | မဖြည့်ဘူး (အတွင်း ဟောင်း) |
| `BS_HATCHED` | `0x2 (2)` | မျဉ်းစင်း ပုံစံ (HS_*) |
| `BS_PATTERN` | `0x3 (3)` | Bitmap ပုံစံ |
| `BS_INDEXED` | `0x4 (4)` | Palette index |
| `BS_DIBPATTERN` | `0x5 (5)` | DIB ပုံစံ |
| `BS_DIBPATTERNPT` | `0x6 (6)` | DIB ပုံစံ (pointer) |
| `BS_PATTERN8X8` | `0x7 (7)` | 8x8 bitmap ပုံစံ |
| `BS_DIBPATTERN8X8` | `0x8 (8)` | 8x8 DIB ပုံစံ |
| `BS_MONOPATTERN` | `0x9 (9)` | Monochrome ပုံစံ |

## Hatch ပုံစံ (HS_*)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `HS_HORIZONTAL` | `0x0 (0)` | အလျားလိုက် မျဉ်း — |
| `HS_VERTICAL` | `0x1 (1)` | ဒေါင်လိုက် မျဉ်း \| |
| `HS_FDIAGONAL` | `0x2 (2)` | စောင်းမျဉ်း \\ |
| `HS_BDIAGONAL` | `0x3 (3)` | စောင်းမျဉ်း / |
| `HS_CROSS` | `0x4 (4)` | အလျား+ဒေါင် + |
| `HS_DIAGCROSS` | `0x5 (5)` | စောင်းနှစ်ခု X |
