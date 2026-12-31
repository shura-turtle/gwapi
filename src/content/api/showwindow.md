---
name: ShowWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ကို ပြတာ / ဖျောက်တာ / အကြီးအသေး ပြောင်းတာ။ CreateWindowExW နဲ့ ဆောက်ပြီးရင် ဒါနဲ့ ပြရတာ ပုံမှန်ပဲ။
why_use: >-
  Window ဆောက်ပြီးရုံနဲ့ မပေါ်သေးဘူး။ <b>ပြဖို့၊ ဖျောက်ဖို့၊ minimize လုပ်ဖို့</b> ဒီ API တစ်ခုတည်းနဲ့ အကုန်လုပ်လို့ရတယ်။
related: [CreateWindowExW, UpdateWindow, DestroyWindow]
pitfalls:
  - "Return က 'အောင်မြင်တယ်' မဟုတ်ဘူး — အရင်က ပေါ်နေခဲ့လား ဆိုတာကို ပြန်ပေးတာ။ Error စစ်ဖို့ သုံးလို့ မရဘူး။"
keywords: [show window, window ပြ, SW_SHOW, SW_HIDE, minimize]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ShowWindow(
  HWND hWnd,
  int  nCmdShow
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ပြမယ့် / ဖျောက်မယ့် window |
| nCmdShow | <span class="sal sal-in">[in]</span> | int | `SW_SHOW` ပြ၊ `SW_HIDE` ဖျောက်၊ `SW_MINIMIZE` အသေးချ၊ `SW_MAXIMIZE` အကြီးချဲ့ |

## Values

**[nCmdShow (SW_*) Values →](/gwapi/api/showwindow/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

Window က အရင်က ပေါ်နေခဲ့ရင် သုညမဟုတ်တာ၊ ဖျောက်ထားခဲ့ရင် 0။

## Example

```c
ShowWindow(hwnd, SW_SHOW);     /* ပြ */
ShowWindow(hwnd, SW_HIDE);     /* ဖျောက် */
```
