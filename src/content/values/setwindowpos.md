---
title: "SetWindowPos တန်ဖိုးများ"
api: "SetWindowPos"
slug_ref: "setwindowpos"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## hWndInsertAfter — အပေါ်အောက် အစဉ်

| Name | Hex | Meaning |
|---|---|---|
| `HWND_TOP` | `0` | အပေါ်ဆုံးကို တင် (topmost အုပ်စုထဲမှာ) |
| `HWND_BOTTOM` | `1` | အောက်ဆုံးကို ချ |
| `HWND_TOPMOST` | `-1` | အမြဲ အပေါ်ဆုံးမှာ နေ (topmost လုပ်) |
| `HWND_NOTOPMOST` | `-2` | Topmost ဖြုတ်၊ ပုံမှန် ပြန်ဖြစ် |

## uFlags (SWP_*) — ဘာပြောင်းမလဲ

| Name | Hex | Meaning |
|---|---|---|
| `SWP_NOSIZE` | `0x0001` | အရွယ်အစား မပြောင်းနဲ့ (cx/cy လျစ်လျူရှု) |
| `SWP_NOMOVE` | `0x0002` | နေရာ မရွှေ့နဲ့ (X/Y လျစ်လျူရှု) |
| `SWP_NOZORDER` | `0x0004` | အပေါ်အောက် အစဉ် မပြောင်းနဲ့ |
| `SWP_NOREDRAW` | `0x0008` | ပြန်မဆွဲနဲ့ |
| `SWP_NOACTIVATE` | `0x0010` | Focus မယူနဲ့ / active မလုပ်နဲ့ |
| `SWP_FRAMECHANGED` | `0x0020` | Frame style ပြောင်းထားတယ်၊ `WM_NCCALCSIZE` ပို့ |
| `SWP_SHOWWINDOW` | `0x0040` | Window ကို ပြ |
| `SWP_HIDEWINDOW` | `0x0080` | Window ကို ဖျောက် |
| `SWP_NOCOPYBITS` | `0x0100` | Client area ပုံကို ကူးမထားနဲ့ |
| `SWP_NOOWNERZORDER` | `0x0200` | ပိုင်ရှင် window ရဲ့ အစဉ် မပြောင်းနဲ့ |
| `SWP_NOSENDCHANGING` | `0x0400` | `WM_WINDOWPOSCHANGING` မပို့နဲ့ |
| `SWP_DEFERERASE` | `0x2000` | `WM_SYNCPAINT` ကို နောက်မှ ပို့ |
| `SWP_ASYNCWINDOWPOS` | `0x4000` | တခြား thread ရဲ့ window ဆို စောင့်မနေဘဲ တန်းပို့ |

