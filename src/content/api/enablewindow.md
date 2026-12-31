---
name: EnableWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window / button ကို သုံးလို့ရအောင် ဖွင့်တာ၊ မရအောင် ပိတ်တာ (grey ဖြစ်သွားတာ)။
why_use: >-
  Form မပြည့်သေးရင် OK ခလုတ်ကို ပိတ်ထားချင်တာမျိုး။ <b>Disable လုပ်ထားတဲ့ control က click နဲ့ keyboard input မယူဘူး။</b>
related: [IsWindowVisible, ShowWindow, GetDlgItem]
pitfalls:
  - "Return က အောင်မြင်မှု မဟုတ်ဘူး — အရင်က disable ဖြစ်နေခဲ့လား ဆိုတာကို ပြန်ပေးတာ။"
  - "မိဘ window ကို disable လုပ်ရင် child တွေပါ input မရတော့ဘူး။"
keywords: [disable, grey, ခလုတ်ပိတ်, enable]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnableWindow(
  HWND hWnd,
  BOOL bEnable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ဖွင့်/ပိတ်မယ့် window |
| bEnable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = သုံးလို့ရ၊ `FALSE` = ပိတ်ထား (grey) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_ENABLE` | `0x000A` | ဖွင့်/ပိတ် ပြောင်းရင် ရမယ့် message |
| `WS_DISABLED` | `0x08000000` | Disable ဖြစ်နေတဲ့ style flag |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အရင်က disable ဖြစ်နေခဲ့ရင် သုညမဟုတ်တာ၊ enable ဖြစ်နေခဲ့ရင် 0။

## Example

```c
EnableWindow(GetDlgItem(hDlg, IDOK), FALSE); /* OK ပိတ်ထား */
```
