---
name: EndDialog
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Modal dialog ကို ပိတ်ပြီး DialogBoxParamW ကို ရလဒ်တန်ဖိုး ပြန်ပို့တာ။
why_use: >-
  OK / Cancel နှိပ်ရင် ဒါနဲ့ ပိတ်ရတယ်။ <b>ပေးလိုက်တဲ့ တန်ဖိုးက DialogBoxParamW ရဲ့ return ဖြစ်သွားတယ်။</b>
related: [DialogBoxParamW, GetDlgItem]
pitfalls:
  - "Modal dialog အတွက်ပဲ။ Modeless dialog (CreateDialogParamW) ဆိုရင် DestroyWindow သုံးရတယ်။"
keywords: [dialog ပိတ်, EndDialog]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EndDialog(
  HWND    hDlg,
  INT_PTR nResult
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | ပိတ်မယ့် dialog |
| nResult | <span class="sal sal-in">[in]</span> | INT_PTR | DialogBoxParamW ကို ပြန်ပို့မယ့် တန်ဖိုး။ ပုံမှန် `IDOK` / `IDCANCEL` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK နဲ့ ပိတ်တယ် |
| `IDCANCEL` | `2` | Cancel / Esc / X နဲ့ ပိတ်တယ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hDlg`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `INT_PTR` | Pointer နဲ့ အရွယ်တူ ကိန်း (64-bit Windows မှာ 64-bit) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
case IDOK:
    EndDialog(hDlg, IDOK);
    return TRUE;
```
