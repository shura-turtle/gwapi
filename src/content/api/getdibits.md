---
name: GetDIBits
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Bitmap ထဲက pixel တွေကို ကိုယ့် buffer ထဲ ကူးထုတ်တာ — ဘယ် format နဲ့ လိုချင်လဲ သတ်မှတ်လို့ရတယ်။
why_use: >-
  Screenshot ကို ဖိုင်သိမ်းတာ၊ pixel စစ်တာ၊ ပုံကို တခြား format ပြောင်းတာတွေမှာ သုံးတယ်။ <b>buffer NULL ပေးပြီး အရင် ခေါ်ရင် လိုတဲ့ အရွယ်/အချက်အလက် အရင် သိရတယ်</b>။
related: [SetDIBits, CreateDIBSection, BitBlt]
pitfalls:
  - "Bitmap က DC ထဲ select လုပ်ထားဆဲ ဆိုရင် မရဘူး — အရင် ထုတ်။"
  - "biHeight အပေါင်း ဆိုရင် အောက်ကနေ အပေါ် (bottom-up) စီထားတယ် — ပုံ ပြောင်းပြန် ဖြစ်နေတတ်တဲ့ အကြောင်း။"
  - "Scan line တစ်ခုချင်းစီ 4-byte padding ပါတယ်။"
keywords: [get dibits, pixel ထုတ်, screenshot သိမ်း, bitmap ဖတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetDIBits(
  HDC          hdc,
  HBITMAP      hbm,
  UINT         start,
  UINT         cLines,
  LPVOID       lpvBits,
  LPBITMAPINFO lpbmi,
  UINT         usage
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hdc | HDC | ကိုးကား DC |
| hbm | HBITMAP | ဖတ်မယ့် bitmap |
| start | UINT | စ scan line |
| cLines | UINT | scan line အရေအတွက် |
| lpvBits | LPVOID | pixel ထည့်မယ့် buffer — NULL ဆို အချက်အလက်ပဲ ဖြည့်ပေး |
| lpbmi | LPBITMAPINFO | လိုချင်တဲ့ format (in) + ပြည့်စုံတဲ့ အချက် (out) |
| usage | UINT | DIB_RGB_COLORS |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | RGB အရောင်ဇယား |
| `DIB_PAL_COLORS` | `0x1 (1)` | Palette index |
| `BI_RGB` | `0x0 (0)` | မချုံ့ဘူး |


## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — ကိုးကား DC
- **`hbm`** — bitmap လက်မှတ်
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

ကူးလိုက်တဲ့ scan line အရေအတွက်။ ကျရင် 0။

## Example

```c
BITMAPINFO bmi = {0};
bmi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
GetDIBits(hdc, bmp, 0, 0, NULL, &bmi, DIB_RGB_COLORS); /* အရွယ် အရင်မေး */
bmi.bmiHeader.biBitCount = 32;
bmi.bmiHeader.biCompression = BI_RGB;
int h = abs(bmi.bmiHeader.biHeight);
BYTE *buf = malloc(bmi.bmiHeader.biWidth * h * 4);
GetDIBits(hdc, bmp, 0, h, buf, &bmi, DIB_RGB_COLORS);
```
