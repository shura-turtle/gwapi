---
name: GetWindowRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုလုံး (title bar၊ ဘောင်အပါ) ရဲ့ screen ပေါ်က နေရာနဲ့ အရွယ်ကို RECT ထဲ ထည့်ပေးတာ။
why_use: >-
  Window က screen ဘယ်နေရာမှာ ရှိလဲ၊ screenshot မှာ ဘယ်ကွက် ဖမ်းရမလဲ သိဖို့ သုံး — <b>ကိုဩဒိနိတ်က screen တစ်ခုလုံးကို အခြေခံတယ်</b>။
related: [GetClientRect, BitBlt, InvalidateRect]
pitfalls:
  - "Client area ပဲ လိုရင် GetClientRect — ဒါက ဘောင်တွေပါ ပါတယ်။"
  - "DPI scaling မှာ တန်ဖိုးက process ရဲ့ DPI awareness အလိုက် virtualize ဖြစ်နိုင်တယ်။"
keywords: [window rect, window နေရာ, screen ကိုဩဒိနိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetWindowRect(
  HWND   hWnd,
  LPRECT lpRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-out">[out]</span> | LPRECT | screen ကိုဩဒိနိတ် RECT ထည့်ပေးမယ့်နေရာ |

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
GetWindowRect(hwnd, &rc);
int w = rc.right - rc.left;
int h = rc.bottom - rc.top;
/* rc.left, rc.top က screen ပေါ်က နေရာ */
```
