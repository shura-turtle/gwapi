---
name: AppendMenuW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Menu ရဲ့ အဆုံးမှာ အရာအသစ် (စာသား၊ မျဉ်း၊ sub-menu) တစ်ခု ထည့်တာ။
why_use: >-
  CreateMenu / CreatePopupMenu က အလွတ်ပဲ ပေးတယ်။ <b>အရာတွေ ထည့်ဖို့က ဒီ API</b> ဖြစ်တယ်။
related: [CreateMenu, CreatePopupMenu, TrackPopupMenu]
pitfalls:
  - "`MF_POPUP` ဆိုရင် uIDNewItem နေရာမှာ ID မဟုတ်ဘဲ sub-menu handle ကို ပေးရတယ်။"
  - "Menu ကို window မှာ တပ်ပြီးမှ ထပ်ထည့်ရင် DrawMenuBar ခေါ်မှ ပေါ်လာတတ်တယ်။"
keywords: [menu ထည့်, menu item, MF_STRING]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AppendMenuW(
  HMENU   hMenu,
  UINT    uFlags,
  UINT_PTR uIDNewItem,
  LPCWSTR lpNewItem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | ထည့်မယ့် menu |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | အရာအမျိုးအစားနဲ့ အခြေအနေ။ `MF_STRING`၊ `MF_SEPARATOR`၊ `MF_GRAYED` စသဖြင့် |
| uIDNewItem | <span class="sal sal-in">[in]</span> | UINT_PTR | ရွေးရင် `WM_COMMAND` နဲ့ ပြန်လာမယ့် ID။ `MF_POPUP` ဆိုရင် sub-menu handle |
| lpNewItem | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ပြမယ့် စာသား။ `&` ထည့်ရင် shortcut အက္ခရာ ဖြစ်တယ် (ဥပမာ `L"&File"`) |

## Values

**[uFlags (MF_*) Values →](/gwapi/api/appendmenuw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hMenu`** — menu ရဲ့ handle။ ရတဲ့နေရာ: CreateMenu / CreatePopupMenu / LoadMenuW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMENU` | Menu ရဲ့ handle |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `UINT_PTR` | Pointer နဲ့ အရွယ်တူ အပေါင်းကိန်း |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
AppendMenuW(menu, MF_STRING, ID_OPEN, L"&Open");
AppendMenuW(menu, MF_SEPARATOR, 0, NULL);
AppendMenuW(menu, MF_STRING | MF_GRAYED, ID_SAVE, L"&Save");
```
