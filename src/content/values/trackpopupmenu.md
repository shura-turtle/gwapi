---
title: "TrackPopupMenu တန်ဖိုးများ"
api: "TrackPopupMenu"
slug_ref: "trackpopupmenu"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uFlags (TPM_*) — နေရာချပုံ

| Name | Hex | Meaning |
|---|---|---|
| `TPM_LEFTALIGN` | `0x0000` | x ကို ဘယ်ဘက် အစွန်ထား |
| `TPM_CENTERALIGN` | `0x0004` | x ကို အလယ်ထား |
| `TPM_RIGHTALIGN` | `0x0008` | x ကို ညာဘက် အစွန်ထား |
| `TPM_TOPALIGN` | `0x0000` | y ကို အပေါ်ထား |
| `TPM_VCENTERALIGN` | `0x0010` | y ကို အလယ်ထား |
| `TPM_BOTTOMALIGN` | `0x0020` | y ကို အောက်ထား |

## uFlags (TPM_*) — အပြုအမူ

| Name | Hex | Meaning |
|---|---|---|
| `TPM_LEFTBUTTON` | `0x0000` | ဘယ် mouse ခလုတ်နဲ့ ရွေးလို့ရ |
| `TPM_RIGHTBUTTON` | `0x0002` | ညာ mouse ခလုတ်နဲ့ပါ ရွေးလို့ရ |
| `TPM_RETURNCMD` | `0x0100` | ရွေးတဲ့ ID ကို return အဖြစ် တန်းပေး |
| `TPM_NONOTIFY` | `0x0080` | `WM_COMMAND` မပို့နဲ့ |
| `TPM_RECURSE` | `0x0001` | Menu ပြနေတုန်း နောက် menu ထပ်ပြလို့ရ |
| `TPM_HORIZONTAL` | `0x0000` | နေရာမဆံ့ရင် ဘေးကို ရွှေ့ (ပုံမှန်) |
| `TPM_VERTICAL` | `0x0040` | နေရာမဆံ့ရင် အပေါ်အောက် ရွှေ့ |
| `TPM_NOANIMATION` | `0x4000` | Animation မပါနဲ့ |
| `TPM_LAYOUTRTL` | `0x8000` | ညာကနေ ဘယ် layout |

