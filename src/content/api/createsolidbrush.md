---
name: CreateSolidBrush
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  အရောင်တစ်ရောင်တည်း အပြည့်ဖြည့်တဲ့ brush (ဆေးသုတ်တံ) ဆောက်တာ။ Rectangle/Ellipse/FillRect တွေ အတွင်းဖြည့်ဖို့ သုံးတယ်။
why_use: >-
  ပုံသဏ္ဍာန် အတွင်းပိုင်း အရောင်ဖြည့်တဲ့ အခြေခံ — <b>DC ထဲ select လုပ်ထားတဲ့ brush က ဆွဲသမျှ ပုံရဲ့ အတွင်းအရောင် ဖြစ်တယ်</b>။
related: [SelectObject, DeleteObject, FillRect, CreatePen, GetStockObject]
pitfalls:
  - "ဆောက်တိုင်း DeleteObject လုပ်ဖို့ မမေ့နဲ့ — WM_PAINT ထဲမှာ ဆောက်ပြီး မဖျက်ရင် leak ဖြစ်တယ်။"
  - "အရောင် ခဏခဏ ပြောင်းရင် DC_BRUSH stock object + SetDCBrushColor က ဆောက်/ဖျက် မလိုဘူး။"
keywords: [solid brush, brush ဆောက်, အရောင်ဖြည့်, fill color]
last_updated: "2026-12-30"
---

## Prototype

```c
HBRUSH CreateSolidBrush(
  COLORREF color
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| color | COLORREF | brush အရောင် — RGB(r,g,b) |

## တန်ဖိုးများ

**[COLORREF, Brush အမျိုးအစား, Hatch ပုံစံ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/createsolidbrush/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`HBRUSH (return)`** — brush လက်မှတ် — DeleteObject နဲ့ ဖျက်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `HBRUSH` | Brush (အတွင်းဖြည့် ဆေးတံ) လက်မှတ် |


## Return value

အောင်မြင်ရင် HBRUSH။ ကျရင် `NULL`။

## Example

```c
HBRUSH br = CreateSolidBrush(RGB(30, 144, 255));
HGDIOBJ old = SelectObject(hdc, br);
Rectangle(hdc, 10, 10, 200, 100);
SelectObject(hdc, old);
DeleteObject(br);
```
