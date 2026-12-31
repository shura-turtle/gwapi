---
name: Ellipse
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ဘဲဥပုံ (ellipse) / စက်ဝိုင်း ဆွဲတာ — ပေးတဲ့ ထောင့်မှန်ကွက်ထဲမှာ အတိအကျ ဝင်အောင် ဆွဲတယ်၊ ဘောင် pen၊ အတွင်း brush။
why_use: >-
  စက်ဝိုင်း လိုချင်ရင် အကျယ်=အမြင့် ဖြစ်တဲ့ ကွက် ပေး။ Rectangle နဲ့ အတွေးအခေါ် တူတူပဲ — <b>အရောင်က DC ထဲက pen/brush</b>။
related: [Rectangle, CreatePen, CreateSolidBrush]
pitfalls:
  - "ကွက်ရဲ့ right/bottom မပါဘူး။"
  - "ဘောင်/အဖြည့် ပိတ်ချင်ရင် NULL_PEN / NULL_BRUSH stock object သုံး။"
keywords: [ellipse, စက်ဝိုင်းဆွဲ, ဘဲဥပုံ, circle]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Ellipse(
  HDC hdc,
  int left,
  int top,
  int right,
  int bottom
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| left, top | <span class="sal sal-in">[in]</span> | int | ပတ်ထားတဲ့ ကွက် အပေါ်ဘယ် |
| right, bottom | <span class="sal sal-in">[in]</span> | int | ကွက် အောက်ညာ (မပါ) |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — device context လက်မှတ်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
/* အချင်း 100 စက်ဝိုင်း */
Ellipse(hdc, 50, 50, 150, 150);
```
