---
name: GetClientRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ အတွင်းပိုင်း (client area — title bar/ဘောင် မပါ) အရွယ်ကို RECT ထဲ ထည့်ပေးတာ။ left/top က အမြဲ 0,0။
why_use: >-
  ဆွဲမယ့် နေရာ ဘယ်လောက် ကျယ်လဲ သိဖို့ WM_PAINT ထဲမှာ အမြဲ လိုတယ် — <b>right = အကျယ်၊ bottom = အမြင့်</b> လို့ ဖတ်လို့ရတယ်။
related: [GetWindowRect, InvalidateRect, DrawTextW]
pitfalls:
  - "Screen ကိုဩဒိနိတ် မဟုတ်ဘူး — window အတွင်းက 0,0 က စတယ်။ Screen နေရာ လိုရင် ClientToScreen တွဲသုံး။"
  - "Window အပြင် အရွယ်လိုရင် GetWindowRect။"
keywords: [client rect, window အတွင်းအရွယ်, client area]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetClientRect(
  HWND   hWnd,
  LPRECT lpRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-out">[out]</span> | LPRECT | အရွယ် ထည့်ပေးမယ့် RECT |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window လက်မှတ်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `RECT` | ထောင့်မှန် နေရာ — `left, top, right, bottom`။ right/bottom က မပါဘူး (exclusive) — အကျယ်က `right-left` |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
RECT rc;
GetClientRect(hwnd, &rc);
int w = rc.right - rc.left;   /* = rc.right */
int h = rc.bottom - rc.top;   /* = rc.bottom */
```
