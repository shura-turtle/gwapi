---
name: StretchBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  BitBlt လိုပဲ pixel ကူးပေမယ့် အရွယ်အစား ကြီး/သေး ပြောင်းပြီး ကူးတာ — ပုံကို ချဲ့/ကျုံ့ ပြဖို့။
why_use: >-
  Thumbnail ပြတာ၊ ပုံကို window အရွယ်နဲ့ ကိုက်အောင် ချဲ့တာတွေမှာ သုံးတယ်။ <b>အရည်အသွေး ကောင်းချင်ရင် SetStretchBltMode(hdc, HALFTONE) အရင် ခေါ်ထား</b>။
related: [BitBlt, PatBlt, CreateCompatibleBitmap]
pitfalls:
  - "ပုံမှန် mode (COLORONCOLOR) နဲ့ ကျုံ့ရင် pixel တွေ ပျောက်ပြီး ကြမ်းတယ် — HALFTONE က ချောပေမယ့် နှေးတယ်၊ ပြီးရင် SetBrushOrgEx ခေါ်ဖို့ MSDN က ပြောတယ်။"
  - "Source အကျယ်/အမြင့် အနှုတ် ပေးရင် ပုံ ပြောင်းပြန် (mirror) ဖြစ်တယ် — တမင် လုပ်ချင်ရင် အသုံးဝင်တယ်။"
keywords: [stretch blt, ပုံချဲ့, ပုံကျုံ့, thumbnail, resize image]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StretchBlt(
  HDC   hdcDest,
  int   xDest,
  int   yDest,
  int   wDest,
  int   hDest,
  HDC   hdcSrc,
  int   xSrc,
  int   ySrc,
  int   wSrc,
  int   hSrc,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdcDest | <span class="sal sal-in">[in]</span> | HDC | လက်ခံမယ့် DC |
| xDest, yDest | <span class="sal sal-in">[in]</span> | int | လက်ခံဘက် ထောင့် |
| wDest, hDest | <span class="sal sal-in">[in]</span> | int | လက်ခံဘက် အရွယ် |
| hdcSrc | <span class="sal sal-in">[in]</span> | HDC | အရင်းအမြစ် DC |
| xSrc, ySrc | <span class="sal sal-in">[in]</span> | int | အရင်းအမြစ်ဘက် ထောင့် |
| wSrc, hSrc | <span class="sal sal-in">[in]</span> | int | အရင်းအမြစ် အရွယ် — dest နဲ့ မတူရင် ချဲ့/ကျုံ့တယ် |
| rop | <span class="sal sal-in">[in]</span> | DWORD | ပေါင်းနည်း — ပုံမှန် SRCCOPY |

## Values

**[ROP code, Stretch mode Values →](/gwapi/api/stretchblt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdcDest / hdcSrc`** — လက်ခံဘက် / အရင်းအမြစ် DC လက်မှတ်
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
SetStretchBltMode(hdc, HALFTONE);
/* 800x600 ပုံကို 200x150 thumbnail အဖြစ် */
StretchBlt(hdc, 0, 0, 200, 150, mem, 0, 0, 800, 600, SRCCOPY);
```
