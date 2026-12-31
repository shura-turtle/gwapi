---
title: "LoadImageW တန်ဖိုးများ"
api: "LoadImageW"
slug_ref: "loadimagew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## type (IMAGE_*) — ပုံအမျိုးအစား

| Name | Hex | Meaning |
|---|---|---|
| `IMAGE_BITMAP` | `0` | Bitmap ပုံ |
| `IMAGE_ICON` | `1` | Icon |
| `IMAGE_CURSOR` | `2` | Mouse cursor |

## fuLoad (LR_*) — load ပုံစံ

| Name | Hex | Meaning |
|---|---|---|
| `LR_DEFAULTCOLOR` | `0x0000` | ပုံမှန် အရောင် (ပုံမှန်) |
| `LR_MONOCHROME` | `0x0001` | အဖြူအမည်း ပုံ |
| `LR_COLOR` | `0x0002` | အရောင်ပုံ (ခေတ်ဟောင်း) |
| `LR_COPYRETURNORG` | `0x0004` | မူရင်း handle ကို ပြန် (copy မလုပ်) |
| `LR_COPYDELETEORG` | `0x0008` | Copy လုပ်ပြီး မူရင်း ဖျက် |
| `LR_LOADFROMFILE` | `0x0010` | ဖိုင်ကနေ load (name = လမ်းကြောင်း) |
| `LR_LOADTRANSPARENT` | `0x0020` | ပထမအရောင်ကို ဖောက်ထွင်း လုပ် |
| `LR_DEFAULTSIZE` | `0x0040` | System ပုံမှန် အရွယ် သုံး |
| `LR_VGACOLOR` | `0x0080` | VGA အရောင် (ခေတ်ဟောင်း) |
| `LR_LOADMAP3DCOLORS` | `0x1000` | 3D အရောင်တွေနဲ့ အစားထိုး |
| `LR_CREATEDIBSECTION` | `0x2000` | DIB section အဖြစ် load (bitmap) |
| `LR_COPYFROMRESOURCE` | `0x4000` | Resource ကနေ တကယ် copy လုပ် |
| `LR_SHARED` | `0x8000` | မျှဝေသုံး — ကိုယ်တိုင် မဖျက်နဲ့ |

## System icon/cursor များ (hInst=NULL နဲ့ သုံး)

| Name | Hex | Meaning |
|---|---|---|
| `IDI_APPLICATION` | `32512` | ပုံမှန် program icon |
| `IDI_ERROR / IDI_HAND` | `32513` | အမှား icon |
| `IDI_QUESTION` | `32514` | မေးခွန်း icon |
| `IDI_WARNING / IDI_EXCLAMATION` | `32515` | သတိပေး icon |
| `IDI_INFORMATION / IDI_ASTERISK` | `32516` | အချက်အလက် icon |
| `IDI_SHIELD` | `32518` | UAC shield icon |
| `IDC_ARROW` | `32512` | ပုံမှန် မြှား cursor |
| `IDC_IBEAM` | `32513` | စာရိုက် cursor |
| `IDC_WAIT` | `32514` | စောင့်နေတဲ့ cursor |
| `IDC_HAND` | `32649` | လက် cursor (link) |

