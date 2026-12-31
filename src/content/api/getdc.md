---
name: GetDC
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ပေါ်မှာ ပုံဆွဲဖို့ လက်မှတ် (device context, DC) ယူတာ။ စာရေးတာ၊ ပုံဆွဲတာ အကုန် DC ကနေပဲ လုပ်ရတယ်။
why_use: >-
  `WM_PAINT` မဟုတ်တဲ့အချိန် ချက်ချင်း ဆွဲချင်ရင် သုံးတယ်။ <b>ယူပြီးရင် ReleaseDC နဲ့ ပြန်ပေးရတယ်</b> — မပေးရင် DC ကုန်သွားပြီး တခြား program တွေပါ ဆွဲမရ ဖြစ်နိုင်တယ်။
related: [ReleaseDC, BeginPaint, EndPaint]
pitfalls:
  - "GetDC နဲ့ ယူရင် <b>ReleaseDC နဲ့ ပြန်ပေး</b>၊ BeginPaint နဲ့ ယူရင် EndPaint နဲ့ ပြန်ပေး။ တွဲမှားရင် ပြဿနာတက်တယ်။"
  - "`hWnd` ကို `NULL` ပေးရင် screen တစ်ခုလုံးရဲ့ DC ရတယ်။"
keywords: [get dc, device context, ပုံဆွဲ, HDC]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC GetDC(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | ဆွဲမယ့် window။ `NULL` ဆို screen တစ်ခုလုံး |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `HDC` | ဆွဲဖို့ device context ရဲ့ handle — screen/printer ပေါ် ဆွဲတဲ့နေရာ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် HDC၊ ကျရင် `NULL`။

## Example

```c
HDC hdc = GetDC(hwnd);
TextOutW(hdc, 10, 10, L"မင်္ဂလာပါ", 9);
ReleaseDC(hwnd, hdc);   /* ပြန်ပေးဖို့ မမေ့နဲ့ */
```
