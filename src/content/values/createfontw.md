---
title: "CreateFontW တန်ဖိုးများ"
api: "CreateFontW"
slug_ref: "createfontw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## အထူ (FW_*)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `FW_DONTCARE` | `0x0 (0)` | မရွေးဘူး (400 ဖြစ်သွားတယ်) |
| `FW_THIN` | `0x64 (100)` | အပါးဆုံး |
| `FW_EXTRALIGHT / FW_ULTRALIGHT` | `0xC8 (200)` | အလွန်ပါး |
| `FW_LIGHT` | `0x12C (300)` | ပါး |
| `FW_NORMAL / FW_REGULAR` | `0x190 (400)` | ပုံမှန် |
| `FW_MEDIUM` | `0x1F4 (500)` | အလယ် |
| `FW_SEMIBOLD / FW_DEMIBOLD` | `0x258 (600)` | အနည်းငယ် ထူ |
| `FW_BOLD` | `0x2BC (700)` | Bold |
| `FW_EXTRABOLD / FW_ULTRABOLD` | `0x320 (800)` | အလွန်ထူ |
| `FW_HEAVY / FW_BLACK` | `0x384 (900)` | အထူဆုံး |

## Charset / Quality / Pitch-Family

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `ANSI_CHARSET` | `0x0 (0)` | အနောက်တိုင်း စာ |
| `DEFAULT_CHARSET` | `0x1 (1)` | Font နာမည်အလိုက် (ပုံမှန် ဒါသုံး) |
| `SYMBOL_CHARSET` | `0x2 (2)` | သင်္ကေတ font |
| `SHIFTJIS_CHARSET` | `0x80 (128)` | ဂျပန် |
| `DEFAULT_QUALITY` | `0x0 (0)` | ပုံမှန် အရည်အသွေး |
| `DRAFT_QUALITY` | `0x1 (1)` | မြန်၊ ကြမ်း |
| `PROOF_QUALITY` | `0x2 (2)` | အရည်အသွေး ဦးစား |
| `NONANTIALIASED_QUALITY` | `0x3 (3)` | အနား မချောဘူး |
| `ANTIALIASED_QUALITY` | `0x4 (4)` | အနား ချော |
| `CLEARTYPE_QUALITY` | `0x5 (5)` | ClearType (LCD မှာ အကောင်းဆုံး) |
| `CLEARTYPE_NATURAL_QUALITY` | `0x6 (6)` | ClearType သဘာဝ အကျယ် |
| `DEFAULT_PITCH` | `0x0 (0)` | Pitch မရွေး |
| `FIXED_PITCH` | `0x1 (1)` | စာလုံး အကျယ် တူ (monospace) |
| `VARIABLE_PITCH` | `0x2 (2)` | အကျယ် မတူ |
| `FF_DONTCARE` | `0x00` | Family မရွေး |
| `FF_ROMAN` | `0x10` | Serif (Times လို) |
| `FF_SWISS` | `0x20` | Sans-serif (Arial လို) |
| `FF_MODERN` | `0x30` | Monospace (Courier လို) |
| `FF_SCRIPT` | `0x40` | လက်ရေး ပုံစံ |
| `FF_DECORATIVE` | `0x50` | အလှဆင် font |
