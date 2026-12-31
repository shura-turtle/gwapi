---
name: DialogBoxParamW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Resource ထဲက dialog ပုံစံနဲ့ modal dialog တစ်ခု ဖွင့်တာ — ပိတ်မှ ပြန်လာတယ်။
why_use: >-
  Settings / About လို dialog တွေအတွက်။ <b>Modal ဆိုတာ dialog မပိတ်မချင်း မိဘ window ကို နှိပ်လို့ မရဘူး</b> ဆိုတာပဲ။
related: [EndDialog, GetDlgItem, MessageBoxW]
pitfalls:
  - "Dialog ပိတ်ဖို့ EndDialog ကိုပဲ သုံးရတယ် — DestroyWindow သုံးရင် program က ဒီ API ထဲမှာ ပိတ်မိနေမယ်။"
  - "DlgProc က message ကိုင်တွယ်ပြီးရင် `TRUE`၊ မကိုင်တွယ်ရင် `FALSE` ပြန်ရတယ် — WndProc နဲ့ မတူဘူး။"
keywords: [dialog ဖွင့်, modal dialog, DialogBoxParamA]
last_updated: "2026-12-31"
---

## Prototype

```c
INT_PTR DialogBoxParamW(
  HINSTANCE hInstance,
  LPCWSTR   lpTemplateName,
  HWND      hWndParent,
  DLGPROC   lpDialogFunc,
  LPARAM    dwInitParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HINSTANCE | Dialog resource ပါတဲ့ program/DLL handle |
| lpTemplateName | <span class="sal sal-in">[in]</span> | LPCWSTR | Dialog resource နာမည် ဒါမှမဟုတ် `MAKEINTRESOURCEW(id)` |
| hWndParent | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | မိဘ window။ Modal အနေနဲ့ ဒါကို ပိတ်ထားမယ် |
| lpDialogFunc | <span class="sal sal-in">[in]</span> | DLGPROC | Dialog message တွေ ကိုင်တွယ်မယ့် function |
| dwInitParam | <span class="sal sal-in">[in]</span> | LPARAM | `WM_INITDIALOG` နဲ့အတူ ပို့မယ့် data။ ပုံမှန် 0 |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_INITDIALOG` | `0x0110` | Dialog စဖွင့်ရင် ရမယ့် message |
| `IDOK` | `1` | OK ခလုတ် ID |
| `IDCANCEL` | `2` | Cancel ခလုတ် ID |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hInstance`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hWndParent`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINSTANCE` | Program/DLL ရဲ့ handle — HMODULE နဲ့ အတူတူပဲ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `DLGPROC` | Dialog message တွေ ကိုင်တွယ်မယ့် callback function ရဲ့ လိပ်စာ |
| `LPARAM` | Message နဲ့အတူ ပို့တဲ့ pointer-sized တန်ဖိုး။ အဓိပ္ပာယ်က message အပေါ် မူတည်တယ် |
| `INT_PTR` | Pointer နဲ့ အရွယ်တူ ကိန်း (64-bit Windows မှာ 64-bit) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

EndDialog မှာ ပေးလိုက်တဲ့ တန်ဖိုး။ ကျရင် -1 ပြီး `GetLastError()` စစ်ရတယ်။

## Example

```c
INT_PTR r = DialogBoxParamW(hInst, MAKEINTRESOURCEW(IDD_SETTINGS),
                            hwnd, SettingsProc, 0);
if (r == IDOK) { /* Save နှိပ်တယ် */ }
```
