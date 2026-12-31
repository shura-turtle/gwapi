---
name: ReleaseDC
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  GetDC နဲ့ ယူထားတဲ့ DC ကို ပြန်ပေးတာ။ ယူထားသမျှ ပြန်ပေးရတဲ့ စည်းကမ်းပဲ။
why_use: >-
  DC က အကန့်အသတ်ရှိတဲ့ အရင်းအမြစ်။ <b>မပြန်ပေးရင် leak ဖြစ်ပြီး</b> ကြာရင် window တွေ ဆွဲမရတော့ဘူး။
related: [GetDC, BeginPaint, EndPaint]
pitfalls:
  - "BeginPaint က DC ကို ဒါနဲ့ ပြန်မပေးရဘူး — EndPaint သုံးရတယ်။"
keywords: [release dc, DC ပြန်ပေး, device context လွှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
int ReleaseDC(
  HWND hWnd,
  HDC  hDC
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | GetDC တုန်းက ပေးခဲ့တဲ့ window |
| hDC | <span class="sal sal-in">[in]</span> | HDC | ပြန်ပေးမယ့် DC |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hDC`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `HDC` | ဆွဲဖို့ device context ရဲ့ handle — screen/printer ပေါ် ဆွဲတဲ့နေရာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

လွှတ်ပြီးရင် 1၊ မလွှတ်ရသေးရင် 0။ ပုံမှန် စစ်စရာ မလိုဘူး။

## Example

```c
HDC hdc = GetDC(hwnd);
/* ... ဆွဲ ... */
ReleaseDC(hwnd, hdc);
```
