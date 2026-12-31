---
name: CreatePopupMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Right-click နှိပ်ရင် ပေါ်လာတဲ့ popup (context) menu အလွတ် ဆောက်တာ။
why_use: >-
  Context menu ပြချင်ရင် ဒါနဲ့ ဆောက်၊ AppendMenuW နဲ့ ထည့်၊ <b>TrackPopupMenu နဲ့ ပြ</b> — ဒီသုံးဆင့်ပဲ။
related: [TrackPopupMenu, AppendMenuW, CreateMenu, DestroyMenu]
pitfalls:
  - "ပြပြီးရင် DestroyMenu လုပ်ဖို့ မမေ့နဲ့ — မဟုတ်ရင် menu handle တွေ စုပုံလာမယ်။"
keywords: [popup menu, context menu, right click menu]
last_updated: "2026-12-31"
---

## Prototype

```c
HMENU CreatePopupMenu(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_CONTEXTMENU` | `0x007B` | Right-click ရင် ရမယ့် message |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMENU` | Menu ရဲ့ handle |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် menu handle၊ ကျရင် `NULL`။

## Example

```c
HMENU pop = CreatePopupMenu();
AppendMenuW(pop, MF_STRING, ID_COPY, L"Copy");
TrackPopupMenu(pop, TPM_RIGHTBUTTON, x, y, 0, hwnd, NULL);
DestroyMenu(pop);
```
