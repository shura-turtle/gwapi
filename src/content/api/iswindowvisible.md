---
name: IsWindowVisible
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window က ပေါ်နေလား ဖျောက်ထားလား စစ်တာ။
why_use: >-
  Toggle လုပ်ချင်ရင် အရင် အခြေအနေကို သိရတယ်။ <b>မိဘ window ဖျောက်ထားရင် child ကလည်း မပေါ်ဘူးလို့</b> ပြန်တယ်။
related: [ShowWindow, EnableWindow, IsWindow]
pitfalls:
  - "Window ပေါ်နေတယ်ဆိုတာ screen ပေါ်မှာ တကယ် မြင်ရတယ်လို့ မဆိုလိုဘူး — တခြား window အောက်မှာ ပုန်းနေနိုင်တယ်၊ minimize ဖြစ်နေနိုင်တယ်။"
keywords: [visible စစ်, ပေါ်နေလား, WS_VISIBLE]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL IsWindowVisible(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | စစ်မယ့် window |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WS_VISIBLE` | `0x10000000` | ပေါ်နေတဲ့ style flag |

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

ပေါ်နေရင် သုညမဟုတ်တာ၊ ဖျောက်ထားရင် (ဒါမှမဟုတ် မိဘ ဖျောက်ထားရင်) 0။

## Example

```c
if (!IsWindowVisible(hwnd))
    ShowWindow(hwnd, SW_SHOW);
```
