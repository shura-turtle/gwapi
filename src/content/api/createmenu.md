---
name: CreateMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  အလွတ် menu အသစ်တစ်ခု ဆောက်တာ။ Window အပေါ်က menu bar အတွက် သုံးတယ်။
why_use: >-
  Resource file မသုံးဘဲ <b>code ထဲကနေ menu ဆောက်ချင်ရင်</b> ဒီက စရတယ်။ ပြီးမှ AppendMenuW နဲ့ အရာတွေ ထည့်တယ်။
related: [AppendMenuW, CreatePopupMenu, DestroyMenu, TrackPopupMenu]
pitfalls:
  - "Menu ကို window မှာ တပ်ပြီးရင် window ပိတ်တဲ့အခါ Windows က ဖျက်ပေးတယ်။ မတပ်ဘဲ ထားရင် ကိုယ်တိုင် DestroyMenu လုပ်ရတယ်။"
keywords: [menu ဆောက်, menu bar]
last_updated: "2026-12-31"
---

## Prototype

```c
HMENU CreateMenu(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_COMMAND` | `0x0111` | Menu အရာကို ရွေးရင် ရမယ့် message (ID ပါလာ) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMENU` | Menu ရဲ့ handle |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် menu handle၊ ကျရင် `NULL`။

## Example

```c
HMENU menu = CreateMenu();
AppendMenuW(menu, MF_STRING, ID_FILE_EXIT, L"Exit");
SetMenu(hwnd, menu);
```
