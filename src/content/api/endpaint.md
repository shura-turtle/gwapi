---
name: EndPaint
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  BeginPaint နဲ့ စထားတဲ့ ဆွဲခြင်းကို ပိတ်တာ။ 'ဆွဲပြီးပြီ' လို့ Windows ကို ပြောလိုက်တာပဲ။
why_use: >-
  ဒါခေါ်မှ Windows က 'ဒီနေရာ ဆွဲပြီးပြီ' လို့ မှတ်တယ်။ <b>BeginPaint တိုင်းမှာ EndPaint တစ်ခု</b> ရှိရတယ်။
related: [BeginPaint, GetDC, ReleaseDC]
pitfalls:
  - "GetDC က DC ကို ဒါနဲ့ မပိတ်ရဘူး — ReleaseDC သုံးရတယ်။ တွဲမှားတာ အဖြစ်များတယ်။"
keywords: [end paint, ဆွဲပြီး, WM_PAINT ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EndPaint(
  HWND              hWnd,
  const PAINTSTRUCT *lpPaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | BeginPaint တုန်းက window |
| lpPaint | <span class="sal sal-in">[in]</span> | const PAINTSTRUCT * | BeginPaint တုန်းက သုံးခဲ့တဲ့ struct အတိုင်း |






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
| `HDC` | ဆွဲဖို့ device context ရဲ့ handle — screen/printer ပေါ် ဆွဲတဲ့နေရာ |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

အမြဲ သုညမဟုတ်တာ ပြန်တယ်။

## Example

```c
PAINTSTRUCT ps;
HDC hdc = BeginPaint(hwnd, &ps);
/* ... ဆွဲ ... */
EndPaint(hwnd, &ps);
```
