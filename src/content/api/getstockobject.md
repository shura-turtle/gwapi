---
name: GetStockObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Windows မှာ အသင့်ရှိပြီးသား pen/brush/font (stock object) တွေကို ယူတာ — ဆောက်စရာလည်း မလို၊ ဖျက်စရာလည်း မလိုဘူး။
why_use: >-
  အဖြူ/အမည်း brush၊ ဘောင်မရှိတဲ့ pen၊ system font လိုမျိုး အခြေခံတွေအတွက် <b>အမြန်ဆုံး၊ leak မဖြစ်တဲ့ လမ်း</b>။
related: [SelectObject, CreateSolidBrush, CreatePen, DeleteObject]
pitfalls:
  - "Stock object ကို DeleteObject မလုပ်ရဘူး။"
  - "DC_BRUSH / DC_PEN က အရောင် ပြောင်းလို့ရတဲ့ stock — SetDCBrushColor/SetDCPenColor နဲ့ တွဲသုံး။"
  - "DEFAULT_GUI_FONT က dialog font၊ SYSTEM_FONT က ခေတ်ဟောင်း ပုံစံ။"
keywords: [stock object, အသင့်ရှိ pen, null brush, system font]
last_updated: "2026-12-30"
---

## Prototype

```c
HGDIOBJ GetStockObject(
  int i
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| i | int | လိုချင်တဲ့ stock object အမျိုးအစား |

## တန်ဖိုးများ

**[Stock object အမျိုးအစား တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getstockobject/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`HGDIOBJ (return)`** — stock object လက်မှတ် — ပိုင်ရှင် Windows၊ မဖျက်ရဘူး
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |


## Return value

တောင်းတဲ့ stock object ရဲ့ HGDIOBJ။ ကျရင် `NULL`။

## Example

```c
/* ဘောင်မရှိ၊ အတွင်းအဖြူ */
SelectObject(hdc, GetStockObject(NULL_PEN));
SelectObject(hdc, GetStockObject(WHITE_BRUSH));
Rectangle(hdc, 0, 0, 200, 100);
/* ဖျက်စရာ မလိုဘူး */
```
