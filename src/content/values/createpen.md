---
title: "CreatePen တန်ဖိုးများ"
api: "CreatePen"
slug_ref: "createpen"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Pen ပုံစံ (PS_*)

| Name | Hex | Meaning |
|---|---|---|
| `PS_SOLID` | `0x0 (0)` | အပြည့်မျဉ်း |
| `PS_DASH` | `0x1 (1)` | အတိုမျဉ်း - - - |
| `PS_DOT` | `0x2 (2)` | အစက် . . . |
| `PS_DASHDOT` | `0x3 (3)` | အတို+အစက် - . - . |
| `PS_DASHDOTDOT` | `0x4 (4)` | အတို+အစက်နှစ်စက် - . . - |
| `PS_NULL` | `0x5 (5)` | မျဉ်း မဆွဲဘူး (ဘောင် မရှိ) |
| `PS_INSIDEFRAME` | `0x6 (6)` | ပုံအတွင်းဘက်မှာပဲ ဘောင်ဆွဲ |
| `PS_USERSTYLE` | `0x7 (7)` | ကိုယ့်ပုံစံ (ExtCreatePen) |
| `PS_ALTERNATE` | `0x8 (8)` | Pixel တစ်လုံးခြား |

## Geometric pen flag (ExtCreatePen မှာ တွဲသုံး)

| Name | Hex | Meaning |
|---|---|---|
| `PS_ENDCAP_ROUND` | `0x00000000` | မျဉ်းအဆုံး အဝိုင်း |
| `PS_ENDCAP_SQUARE` | `0x00000100` | မျဉ်းအဆုံး လေးထောင့် |
| `PS_ENDCAP_FLAT` | `0x00000200` | မျဉ်းအဆုံး အပြား |
| `PS_JOIN_ROUND` | `0x00000000` | ထောင့်ဆက် အဝိုင်း |
| `PS_JOIN_BEVEL` | `0x00001000` | ထောင့်ဆက် စောင်းဖြတ် |
| `PS_JOIN_MITER` | `0x00002000` | ထောင့်ဆက် အချွန် |
| `PS_COSMETIC` | `0x00000000` | Cosmetic pen |
| `PS_GEOMETRIC` | `0x00010000` | Geometric pen |
## COLORREF — အရောင် တန်ဖိုး

`RGB(r,g,b)` macro နဲ့ ဆောက်တယ် — တန်ဖိုးက `0x00BBGGRR` (အနီက အောက်ဆုံး byte)။ ဥပမာ `RGB(255,0,0)` = `0x000000FF` အနီ၊ `RGB(0,0,255)` = `0x00FF0000` အပြာ။ HTML အရောင် `#RRGGBB` နဲ့ byte အစဉ် ပြောင်းပြန် ဖြစ်နေတာ သတိထား။
