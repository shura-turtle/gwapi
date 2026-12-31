---
name: CreatePen
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  မျဉ်းဆွဲတဲ့ pen ဆောက်တာ — ပုံစံ (အပြည့်/အစက်/အတို)၊ အထူ၊ အရောင် သတ်မှတ်လို့ရတယ်။
why_use: >-
  ပုံသဏ္ဍာန် ဘောင်နဲ့ မျဉ်းတွေရဲ့ အရောင်/အထူက DC ထဲက pen က ဆုံးဖြတ်တယ်။ <b>အထူ 1 ထက် ကြီးရင် PS_DASH လို ပုံစံတွေ မရတော့ဘူး</b> (cosmetic pen ကန့်သတ်ချက်)။
related: [SelectObject, DeleteObject, CreateSolidBrush, LineTo, Rectangle]
pitfalls:
  - "အထူ 0 ဆိုတာ device pixel 1 လုံး အထူ (အမြဲ 1px)။"
  - "အထူ >1 နဲ့ dash/dot ပုံစံ တွဲရင် အပြည့်မျဉ်း ဖြစ်သွားတတ်တယ် — geometric pen (ExtCreatePen) လိုတယ်။"
  - "ဆောက်တိုင်း DeleteObject လုပ်။"
keywords: [create pen, pen ဆောက်, မျဉ်းအရောင်, ဘောင်အထူ]
last_updated: "2026-12-30"
---

## Prototype

```c
HPEN CreatePen(
  int      iStyle,
  int      cWidth,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| iStyle | <span class="sal sal-in">[in]</span> | int | မျဉ်းပုံစံ PS_* |
| cWidth | <span class="sal sal-in">[in]</span> | int | အထူ pixel — 0 ဆို 1px |
| color | <span class="sal sal-in">[in]</span> | COLORREF | pen အရောင် |

## Values

**[Pen ပုံစံ, Geometric pen flag, COLORREF Values →](/gwapi/api/createpen/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`HPEN (return)`** — pen လက်မှတ် — DeleteObject နဲ့ ဖျက်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `HPEN` | Pen (မျဉ်းဆွဲ ကိရိယာ) လက်မှတ် |


## Return value

အောင်မြင်ရင် HPEN။ ကျရင် `NULL`။

## Example

```c
HPEN pen = CreatePen(PS_DASH, 1, RGB(255, 0, 0));
HGDIOBJ old = SelectObject(hdc, pen);
MoveToEx(hdc, 10, 10, NULL);
LineTo(hdc, 200, 10);   /* အနီ အတိုမျဉ်း */
SelectObject(hdc, old);
DeleteObject(pen);
```
