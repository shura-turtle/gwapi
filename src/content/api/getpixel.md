---
name: GetPixel
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  DC ထဲက နေရာတစ်ခု (x,y) ရဲ့ pixel အရောင်ကို ဖတ်တာ။
why_use: >-
  အရောင် စစ်တာ၊ color picker၊ screen ပေါ် ဘာအရောင် ရှိလဲ သိချင်တာတွေမှာ သုံးတယ်။ <b>တစ်ခုချင်း ခေါ်ရတာ နှေးတယ်</b> — pixel အများကြီး လိုရင် GetDIBits နဲ့ တစ်ခါတည်း ယူ။
related: [SetPixel, GetDIBits, BitBlt]
pitfalls:
  - "နေရာက clipping region အပြင်မှာ ဆိုရင် CLR_INVALID (0xFFFFFFFF) ပြန်တယ် — အဖြူရောင်နဲ့ မမှားနဲ့။"
  - "Screen DC ကနေ တစ်လုံးချင်း ဖတ်တာ အရမ်း နှေးတယ်။"
keywords: [get pixel, အရောင်ဖတ်, color picker, pixel color]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF GetPixel(
  HDC hdc,
  int x,
  int y
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဖတ်မယ့် DC |
| x, y | <span class="sal sal-in">[in]</span> | int | pixel နေရာ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### COLORREF — အရောင် တန်ဖိုး

`RGB(r,g,b)` macro နဲ့ ဆောက်တယ် — တန်ဖိုးက `0x00BBGGRR` (အနီက အောက်ဆုံး byte)။ ဥပမာ `RGB(255,0,0)` = `0x000000FF` အနီ၊ `RGB(0,0,255)` = `0x00FF0000` အပြာ။ HTML အရောင် `#RRGGBB` နဲ့ byte အစဉ် ပြောင်းပြန် ဖြစ်နေတာ သတိထား။

| Name | Hex | Meaning |
|---|---|---|
| `CLR_INVALID` | `0xFFFFFFFF` | ကျတယ် / နေရာ မမှန်ဘူး |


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

အဲဒီနေရာရဲ့ COLORREF။ ကျရင် `CLR_INVALID`။ အနီ = `GetRValue(c)`၊ အစိမ်း = `GetGValue(c)`၊ အပြာ = `GetBValue(c)`။

## Example

```c
COLORREF c = GetPixel(hdc, 100, 50);
if (c != CLR_INVALID) {
    int r = GetRValue(c), g = GetGValue(c), b = GetBValue(c);
}
```
