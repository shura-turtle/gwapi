---
title: "AppendMenuW တန်ဖိုးများ"
api: "AppendMenuW"
slug_ref: "appendmenuw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uFlags (MF_*) — အမျိုးအစား (တစ်ခုရွေး)

| Name | Hex | Meaning |
|---|---|---|
| `MF_STRING` | `0x0000` | စာသား အရာ (ပုံမှန်) |
| `MF_BITMAP` | `0x0004` | Bitmap ပုံ အရာ |
| `MF_OWNERDRAW` | `0x0100` | ကိုယ်တိုင် ဆွဲမယ့် အရာ |
| `MF_SEPARATOR` | `0x0800` | မျဉ်းခြား (နှိပ်လို့ မရ) |
| `MF_POPUP` | `0x0010` | Sub-menu ဖွင့်ပေးမယ့် အရာ |

## uFlags (MF_*) — အခြေအနေ (တွဲလို့ရ)

| Name | Hex | Meaning |
|---|---|---|
| `MF_ENABLED` | `0x0000` | သုံးလို့ရ (ပုံမှန်) |
| `MF_GRAYED` | `0x0001` | Grey ဖြစ်၊ နှိပ်လို့ မရ |
| `MF_DISABLED` | `0x0002` | နှိပ်လို့ မရ (grey မဖြစ်) |
| `MF_CHECKED` | `0x0008` | အမှန်ခြစ် ပြထား |
| `MF_UNCHECKED` | `0x0000` | အမှန်ခြစ် မပြ |
| `MF_MENUBARBREAK` | `0x0020` | ကော်လံအသစ် စပြီး မျဉ်းပါ ခြား |
| `MF_MENUBREAK` | `0x0040` | ကော်လံအသစ် စ (မျဉ်းမပါ) |
| `MF_HELP` | `0x4000` | Help အရာ (ညာဘက် ကပ်) |

