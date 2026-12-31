---
title: "SetConsoleTextAttribute တန်ဖိုးများ"
api: "SetConsoleTextAttribute"
slug_ref: "setconsoletextattribute"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## wAttributes အရောင် flag များ

| Name | Hex | Meaning |
|---|---|---|
| `FOREGROUND_BLUE` | `0x0001` | စာလုံးအရောင် အပြာ |
| `FOREGROUND_GREEN` | `0x0002` | စာလုံးအရောင် အစိမ်း |
| `FOREGROUND_RED` | `0x0004` | စာလုံးအရောင် အနီ |
| `FOREGROUND_INTENSITY` | `0x0008` | စာလုံးအရောင် တောက်ပ (bright) |
| `BACKGROUND_BLUE` | `0x0010` | နောက်ခံအရောင် အပြာ |
| `BACKGROUND_GREEN` | `0x0020` | နောက်ခံအရောင် အစိမ်း |
| `BACKGROUND_RED` | `0x0040` | နောက်ခံအရောင် အနီ |
| `BACKGROUND_INTENSITY` | `0x0080` | နောက်ခံအရောင် တောက်ပ (bright) |
| `COMMON_LVB_LEADING_BYTE` | `0x0100` | DBCS ရှေ့ byte (အသုံးနည်း) |
| `COMMON_LVB_TRAILING_BYTE` | `0x0200` | DBCS နောက် byte (အသုံးနည်း) |
| `COMMON_LVB_GRID_HORIZONTAL` | `0x0400` | အပေါ်ဘောင် မျဉ်း (LVB) |
| `COMMON_LVB_GRID_LVERTICAL` | `0x0800` | ဘယ်ဘောင် မျဉ်း (LVB) |
| `COMMON_LVB_GRID_RVERTICAL` | `0x1000` | ညာဘောင် မျဉ်း (LVB) |
| `COMMON_LVB_REVERSE_VIDEO` | `0x4000` | စာလုံး/နောက်ခံ အရောင် ပြောင်းပြန် |
| `COMMON_LVB_UNDERSCORE` | `0x8000` | စာလုံးအောက် မျဉ်းသား |

အရောင်တွဲပုံ — အနီစာလုံး တောက်ပ = `FOREGROUND_RED | FOREGROUND_INTENSITY`။ အဝါ = `FOREGROUND_RED | FOREGROUND_GREEN`။ အဖြူ = `FOREGROUND_RED | FOREGROUND_GREEN | FOREGROUND_BLUE`။ ပုံမှန် မီးခိုးရောင် = `0x07`။
