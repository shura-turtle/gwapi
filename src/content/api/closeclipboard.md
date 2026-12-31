---
name: CloseClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ဖွင့်ထားတဲ့ clipboard ကို ပိတ်ပြီး တခြား program တွေ သုံးလို့ရအောင် ပြန်လွှတ်ပေးတာ။
why_use: >-
  OpenClipboard နဲ့ ဖွင့်ပြီးတိုင်း ဒါနဲ့ ပိတ်ရတယ်။ <b>မပိတ်ရင် system တစ်ခုလုံး copy/paste ရပ်သွားမယ်။</b>
related: [OpenClipboard, SetClipboardData, GetClipboardData]
pitfalls:
  - "Clipboard မဖွင့်ထားဘဲ ခေါ်ရင် ကျတယ်။"
keywords: [clipboard ပိတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL CloseClipboard(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_CLIPBOARDUPDATE` | `0x031D` | Clipboard ပြောင်းရင် ရမယ့် message |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
OpenClipboard(hwnd);
EmptyClipboard();
SetClipboardData(CF_UNICODETEXT, hMem);
CloseClipboard();
```
