---
name: BeginPaint
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  `WM_PAINT` message ရတဲ့အခါ ဆွဲဖို့ DC ယူတာ။ ဘယ်နေရာတွေ ပြန်ဆွဲရမလဲ ဆိုတာပါ `PAINTSTRUCT` ထဲမှာ ပြောပေးတယ်။
why_use: >-
  Window ပြန်ဆွဲတဲ့ ပုံမှန်လမ်းကြောင်းက ဒါပဲ။ <b>`WM_PAINT` ထဲမှာပဲ ခေါ်ရတယ်</b>၊ ပြီးရင် EndPaint နဲ့ ပိတ်ရတယ်။
related: [EndPaint, GetDC, ReleaseDC, UpdateWindow]
pitfalls:
  - "`WM_PAINT` အပြင်မှာ ခေါ်လို့ မရဘူး။ တခြားအချိန် ဆွဲချင်ရင် GetDC သုံး။"
  - "EndPaint မခေါ်ရင် Windows က `WM_PAINT` ကို ထပ်ထပ်ပို့နေပြီး CPU စားကုန်မယ်။"
keywords: [begin paint, WM_PAINT, ဆွဲစ, PAINTSTRUCT]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC BeginPaint(
  HWND          hWnd,
  LPPAINTSTRUCT lpPaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ဆွဲမယ့် window |
| lpPaint | <span class="sal sal-out">[out]</span> | LPPAINTSTRUCT | ဆွဲရမယ့် နေရာ (`rcPaint`) စတဲ့ အချက်အလက် ထည့်ပေးမယ့် struct |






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
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ဆွဲဖို့ HDC။ ကျရင် `NULL` ဖြစ်နိုင်ပေမယ့် လက်တွေ့မှာ ရှားတယ်။

## Example

```c
case WM_PAINT: {
    PAINTSTRUCT ps;
    HDC hdc = BeginPaint(hwnd, &ps);
    TextOutW(hdc, 10, 10, L"မင်္ဂလာပါ", 9);
    EndPaint(hwnd, &ps);
    return 0;
}
```
