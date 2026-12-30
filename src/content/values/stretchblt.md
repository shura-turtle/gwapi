---
title: "StretchBlt တန်ဖိုးများ"
api: "StretchBlt"
slug_ref: "stretchblt"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ROP code (dwRop) — ဘယ်လို ပေါင်းဆွဲမလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SRCCOPY` | `0x00CC0020` | Source ကို ဒီအတိုင်း ကူးချ (အသုံးအများဆုံး) |
| `SRCPAINT` | `0x00EE0086` | Source OR destination |
| `SRCAND` | `0x008800C6` | Source AND destination (mask လုပ်ရာမှာ သုံး) |
| `SRCINVERT` | `0x00660046` | Source XOR destination |
| `SRCERASE` | `0x00440328` | Source AND (NOT destination) |
| `NOTSRCCOPY` | `0x00330008` | Source ကို ပြောင်းပြန်လှန်ပြီး ကူး |
| `NOTSRCERASE` | `0x001100A6` | NOT (source OR destination) |
| `MERGECOPY` | `0x00C000CA` | Source AND pattern (brush) |
| `MERGEPAINT` | `0x00BB0226` | (NOT source) OR destination |
| `PATCOPY` | `0x00F00021` | Brush pattern ကို ကူး |
| `PATPAINT` | `0x00FB0A09` | Pattern OR (NOT source) OR destination |
| `PATINVERT` | `0x005A0049` | Pattern XOR destination |
| `DSTINVERT` | `0x00550009` | Destination ကို ပြောင်းပြန်လှန် |
| `BLACKNESS` | `0x00000042` | အမည်းရောင် ဖြည့် |
| `WHITENESS` | `0x00FF0062` | အဖြူရောင် ဖြည့် |
| `CAPTUREBLT` | `0x40000000` | Layered window တွေပါ ပါအောင် ဖမ်း (SRCCOPY နဲ့ တွဲ) |
| `NOMIRRORBITMAP` | `0x80000000` | RTL mirroring မလုပ်နဲ့ |

## Stretch mode (SetStretchBltMode နဲ့ သတ်မှတ်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `BLACKONWHITE` | `0x1 (1)` | AND ပေါင်း — အမည်းဘက် ဦးစား |
| `WHITEONBLACK` | `0x2 (2)` | OR ပေါင်း — အဖြူဘက် ဦးစား |
| `COLORONCOLOR` | `0x3 (3)` | Pixel ဖျက်ချ (ပုံမှန်) — မြန်၊ ကြမ်း |
| `HALFTONE` | `0x4 (4)` | ပျမ်းမျှတွက်ပြီး ချောအောင် — နှေး၊ လှ |
