---
name: GetDlgItem
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Dialog ထဲက control (button၊ textbox) တစ်ခုကို သူ့ ID နဲ့ ရှာပြီး handle ယူတာ။
why_use: >-
  Control ကို စာသားပြောင်းချင်၊ disable လုပ်ချင်ရင် handle အရင် လိုတယ်။ <b>ID ကနေ handle ရဖို့ ဒါပဲ သုံးရတယ်။</b>
related: [SetDlgItemTextW, GetDlgItemTextW, EnableWindow, DialogBoxParamW]
pitfalls:
  - "ID မှားရင် `NULL` ပြန်တယ် — စစ်ပြီးမှ သုံး။"
  - "Dialog မဟုတ်တဲ့ window မှာလည်း child control ရှာဖို့ သုံးလို့ရတယ်။"
keywords: [control ရှာ, dialog item, IDC_]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetDlgItem(
  HWND hDlg,
  int  nIDDlgItem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | Dialog (ဒါမှမဟုတ် မိဘ window) |
| nIDDlgItem | <span class="sal sal-in">[in]</span> | int | Control ရဲ့ ID။ ဥပမာ `IDC_NAME`၊ `IDOK` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK ခလုတ် ID |
| `IDCANCEL` | `2` | Cancel ခလုတ် ID |
| `IDC_STATIC` | `-1` | Static စာသား (ID မရှိ) |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hDlg`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Control ရဲ့ handle။ မတွေ့ရင် `NULL`။

## Example

```c
HWND edit = GetDlgItem(hDlg, IDC_NAME);
SetFocus(edit);
```
