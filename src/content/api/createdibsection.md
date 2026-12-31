---
name: CreateDIBSection
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Pixel memory ကို ကိုယ်တိုင် တိုက်ရိုက် ဖတ်/ရေးလို့ရတဲ့ bitmap (DIB section) ဆောက်တာ — Windows က memory လိပ်စာ ပြန်ပေးတယ်။
why_use: >-
  Pixel တစ်ခုချင်း မြန်မြန် ပြင်ဖို့ အကောင်းဆုံး လမ်း — <b>SetPixel loop ထက် အဆရာချီ မြန်တယ်</b>။ Image processing၊ game၊ screenshot pixel စစ်တာတွေရဲ့ အခြေခံ။
related: [GetDIBits, SetDIBits, CreateCompatibleBitmap, SelectObject]
pitfalls:
  - "ppvBits က ပြန်ရတဲ့ pointer ကို bitmap ဖျက်ပြီးရင် သုံးလို့ မရဘူး။"
  - "အမြင့် အနှုတ် (-height) ပေးရင် top-down (အပေါ်က စသိမ်း) — ပုံမှန် bottom-up ထက် တွက်ရလွယ်တယ်။"
  - "တစ်ကြောင်း byte အရေအတွက်က 4 နဲ့ စားပြတ်အောင် padding ပါတယ် (stride) — width*4 လို့ မှန်းမတွက်နဲ့ (32bpp ဆိုရင်တော့ ကိုက်တယ်)။"
  - "hSection NULL၊ offset 0 ပေးရင် Windows က memory ကိုယ်တိုင် စီမံတယ် — ပုံမှန် ဒီလိုပဲ သုံးတယ်။"
keywords: [dib section, pixel တိုက်ရိုက်, raw bitmap, image processing]
last_updated: "2026-12-30"
---

## Prototype

```c
HBITMAP CreateDIBSection(
  HDC              hdc,
  const BITMAPINFO *pbmi,
  UINT             usage,
  VOID             **ppvBits,
  HANDLE           hSection,
  DWORD            offset
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HDC | ကိုးကား DC — NULL ဖြစ်နိုင်တယ် |
| pbmi | <span class="sal sal-in">[in]</span> | BITMAPINFO* | အရွယ်/အရောင် format ဖော်ပြချက် |
| usage | <span class="sal sal-in">[in]</span> | UINT | DIB_RGB_COLORS (ပုံမှန်) |
| ppvBits | <span class="sal sal-out">[out]</span> | VOID** | Pixel memory လိပ်စာ ပြန်ထည့်ပေးမယ့်နေရာ |
| hSection | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | File mapping — ပုံမှန် NULL |
| offset | <span class="sal sal-in">[in]</span> | DWORD | Section အတွင်း offset — ပုံမှန် 0 |

## Values

**[BITMAPINFOHEADER အရေးကြီး field Values →](/gwapi/api/createdibsection/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — ကိုးကား device context
- **`HBITMAP (return)`** — DIB bitmap လက်မှတ် — DeleteObject နဲ့ ဖျက်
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

အောင်မြင်ရင် HBITMAP နဲ့ ppvBits ထဲမှာ pixel memory လိပ်စာ။ ကျရင် `NULL`။

## Example

```c
BITMAPINFO bmi = {0};
bmi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
bmi.bmiHeader.biWidth = 320;
bmi.bmiHeader.biHeight = -240;   /* top-down */
bmi.bmiHeader.biPlanes = 1;
bmi.bmiHeader.biBitCount = 32;
bmi.bmiHeader.biCompression = BI_RGB;
DWORD *pixels = NULL;
HBITMAP bmp = CreateDIBSection(hdc, &bmi, DIB_RGB_COLORS,
                               (void**)&pixels, NULL, 0);
for (int i = 0; i < 320*240; i++)
    pixels[i] = 0x00FF0000;  /* BGRA memory: အပြာ */
/* mem DC ထဲ select လုပ်ပြီး BitBlt ကူး */
```
