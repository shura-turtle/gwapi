---
name: SetDIBits
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ့် buffer ထဲက pixel တွေကို bitmap ထဲ ကူးထည့်တာ — GetDIBits ရဲ့ ပြောင်းပြန်။
why_use: >-
  ကိုယ်တွက်ထားတဲ့ pixel တွေ၊ ဖိုင်က ဖတ်ထားတဲ့ ပုံတွေကို bitmap ထဲ ထည့်ပြီး screen ပေါ် ပြဖို့ သုံးတယ်။
related: [GetDIBits, CreateDIBSection, StretchBlt]
pitfalls:
  - "Bitmap က DC ထဲ select လုပ်ထားဆဲ မဖြစ်ရဘူး။"
  - "Bottom-up/top-down (biHeight အပေါင်း/အနှုတ်) မှားရင် ပုံ ပြောင်းပြန် ပေါ်မယ်။"
keywords: [set dibits, pixel ထည့်, ပုံတင်]
last_updated: "2026-12-30"
---

## Prototype

```c
int SetDIBits(
  HDC              hdc,
  HBITMAP          hbm,
  UINT             start,
  UINT             cLines,
  const VOID       *lpBits,
  const BITMAPINFO *lpbmi,
  UINT             ColorUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ကိုးကား DC |
| hbm | <span class="sal sal-in">[in]</span> | HBITMAP | ထည့်မယ့် bitmap |
| start | <span class="sal sal-in">[in]</span> | UINT | စ scan line |
| cLines | <span class="sal sal-in">[in]</span> | UINT | scan line အရေအတွက် |
| lpBits | <span class="sal sal-in">[in]</span> | const VOID* | pixel buffer |
| lpbmi | <span class="sal sal-in">[in]</span> | BITMAPINFO* | buffer ရဲ့ format ဖော်ပြချက် |
| ColorUse | <span class="sal sal-in">[in]</span> | UINT | DIB_RGB_COLORS |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

| Name | Hex | Meaning |
|---|---|---|
| `DIB_RGB_COLORS` | `0x0 (0)` | RGB အရောင်ဇယား |
| `DIB_PAL_COLORS` | `0x1 (1)` | Palette index |


## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — ကိုးကား DC
- **`hbm`** — bitmap လက်မှတ်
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

ကူးလိုက်တဲ့ scan line အရေအတွက်။ ကျရင် 0။

## Example

```c
/* pixels buffer (32bpp top-down) ကို bmp ထဲ ထည့် */
SetDIBits(hdc, bmp, 0, 240, pixels, &bmi, DIB_RGB_COLORS);
```
