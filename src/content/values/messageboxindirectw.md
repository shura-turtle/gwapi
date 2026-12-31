---
title: "MessageBoxIndirectW တန်ဖိုးများ"
api: "MessageBoxIndirectW"
slug_ref: "messageboxindirectw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## MSGBOXPARAMSW struct — အကွက်များ

| Name | Hex | Meaning |
|---|---|---|
| `cbSize` | `-` | Struct အရွယ် — `sizeof(MSGBOXPARAMSW)` ဖြည့် |
| `hwndOwner` | `-` | ပိုင်ရှင် window (မရှိရင် NULL) |
| `hInstance` | `-` | Icon/string resource ပါတဲ့ program handle |
| `lpszText` | `-` | Box ထဲက စာသား |
| `lpszCaption` | `-` | Title စာသား |
| `dwStyle` | `-` | ခလုတ်/icon flag (MB_*) — MessageBoxW ရဲ့ uType နဲ့ တူ |
| `lpszIcon` | `-` | ကိုယ့် icon နာမည် (MB_USERICON မှာပဲ) |
| `dwContextHelpId` | `-` | Help အတွက် context ID |
| `lpfnMsgBoxCallback` | `-` | Help နှိပ်ရင် ခေါ်မယ့် callback |
| `dwLanguageId` | `-` | ခလုတ်စာသား ဘာသာစကား (0 = ပုံမှန်) |

## dwStyle (MB_*) — အသုံးများတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `MB_OK` | `0x00000000` | OK ခလုတ် တစ်ခု |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_ICONERROR` | `0x00000010` | အနီရောင် အမှား icon |
| `MB_ICONQUESTION` | `0x00000020` | မေးခွန်းအမှတ် icon |
| `MB_ICONWARNING` | `0x00000030` | အဝါရောင် သတိပေး icon |
| `MB_ICONINFORMATION` | `0x00000040` | အပြာရောင် အချက်အလက် icon |
| `MB_USERICON` | `0x00000080` | ကိုယ့် icon ကိုယ်သုံး |
| `MB_HELP` | `0x00004000` | Help ခလုတ် ထည့်ပြ |
| `MB_TOPMOST` | `0x00040000` | အပေါ်ဆုံးမှာ အမြဲနေ |

## Return value — နှိပ်လိုက်တဲ့ ခလုတ် ID_*

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK နှိပ်တယ် |
| `IDCANCEL` | `2` | Cancel / Esc / X |
| `IDYES` | `6` | Yes |
| `IDNO` | `7` | No |
| `IDHELP` | `9` | Help နှိပ်တယ် (callback လည်း ခေါ်တယ်) |

