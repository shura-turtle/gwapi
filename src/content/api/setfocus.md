---
name: SetFocus
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Keyboard input ကို ဘယ် window / textbox က လက်ခံမလဲ ဆိုတဲ့ focus ကို ပြောင်းတာ။
why_use: >-
  Dialog ပွင့်လာရင် ပထမ textbox မှာ cursor တန်းပေါ်နေစေချင်တာမျိုး။ <b>Focus ရတဲ့ window ကပဲ key နှိပ်တာတွေ ရတယ်။</b>
related: [GetFocus, SetForegroundWindow, GetDlgItem]
pitfalls:
  - "ကိုယ့် thread ရဲ့ window ကိုပဲ focus ပေးလို့ရတယ်။ တခြား program ကို ပေးချင်ရင် SetForegroundWindow ကို အရင် သုံးရတယ်။"
  - "Return က အရင် focus ရခဲ့တဲ့ window — error စစ်ဖို့ မဟုတ်ဘူး။"
keywords: [focus ပေး, keyboard focus, cursor ချ]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND SetFocus(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Focus ပေးမယ့် window။ `NULL` ဆို focus ဖြုတ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_SETFOCUS` | `0x0007` | Focus ရရင် ရမယ့် message |
| `WM_KILLFOCUS` | `0x0008` | Focus ပျောက်ရင် ရမယ့် message |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အရင် focus ရခဲ့တဲ့ window handle။ မရှိခဲ့ရင် `NULL`။

## Example

```c
SetFocus(GetDlgItem(hDlg, IDC_NAME)); /* နာမည် textbox ကို focus */
```
