---
name: GetDlgItemTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Dialog ထဲက control တစ်ခုရဲ့ စာသားကို ID နဲ့ ဖတ်ယူတာ။
why_use: >-
  User ရိုက်ထားတဲ့ နာမည် / တန်ဖိုးကို ယူဖို့။ <b>Buffer အရွယ်ကို မှန်မှန်ပေးဖို့</b> အရေးကြီးတယ်။
related: [SetDlgItemTextW, GetDlgItem, GetWindowTextW]
pitfalls:
  - "`cchMax` က buffer ထဲ ဆံ့တဲ့ အက္ခရာ အရေအတွက် (`\0` အပါ)။ စာသားရှည်ရင် ဖြတ်ပစ်တယ်၊ error မပြဘူး။"
keywords: [dialog စာသားဖတ်, textbox ဖတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT GetDlgItemTextW(
  HWND   hDlg,
  int    nIDDlgItem,
  LPWSTR lpString,
  int    cchMax
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | Dialog |
| nIDDlgItem | <span class="sal sal-in">[in]</span> | int | Control ရဲ့ ID |
| lpString | <span class="sal sal-out">[out]</span> | LPWSTR | စာသား ထည့်ပေးမယ့် buffer |
| cchMax | <span class="sal sal-in">[in]</span> | int | Buffer အရွယ် (အက္ခရာ အရေအတွက်) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_GETTEXT` | `0x000D` | အတွင်းမှာ ပို့တဲ့ message |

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
| `LPWSTR` | Unicode စာသား ထည့်ပေးမယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးထည့်ပေးတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ကူးပေးလိုက်တဲ့ အက္ခရာ အရေအတွက် (`\0` မပါ)။ စာသားမရှိ/ကျရင် 0။

## Example

```c
WCHAR name[64];
GetDlgItemTextW(hDlg, IDC_NAME, name, 64);
```
