---
name: EmptyClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Clipboard ထဲက အရာအကုန်ကို ရှင်းပစ်ပြီး ကိုယ့် window ကို ပိုင်ရှင် လုပ်တာ။
why_use: >-
  အသစ် copy မလုပ်ခင် အဟောင်းကို ရှင်းရတယ်။ <b>OpenClipboard ပြီးရင် EmptyClipboard၊ ပြီးမှ SetClipboardData</b> ဆိုတဲ့ အစဉ်ပဲ။
related: [OpenClipboard, SetClipboardData, CloseClipboard]
pitfalls:
  - "OpenClipboard မှာ window handle ပေးထားမှ အလုပ်လုပ်တယ် — `NULL` နဲ့ ဖွင့်ထားရင် ကျတယ်။"
keywords: [clipboard ရှင်း, clipboard အလွတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EmptyClipboard(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_DESTROYCLIPBOARD` | `0x0307` | ပိုင်ရှင်ဟောင်း ရမယ့် message — data ရှင်းခံလိုက်ရပြီ |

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
/* SetClipboardData(...) */
CloseClipboard();
```
