---
name: CreateCompatibleDC
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Screen နဲ့ အမျိုးအစားတူတဲ့ memory ထဲက ဆွဲစာရွက် (memory DC) အသစ် ဆောက်တာ။ Bitmap ကို နောက်ကွယ်မှာ အရင်ဆွဲပြီး screen ပေါ် တစ်ခါတည်း ကူးချဖို့ သုံးတယ်။
why_use: >-
  Double-buffering ရဲ့ အစ — <b>တိုက်ရိုက် screen ပေါ် ဆွဲရင် မှိတ်တုတ်မှိတ်တုတ် (flicker) ဖြစ်တယ်</b>။ Memory DC ထဲ အရင်ဆွဲပြီးမှ BitBlt နဲ့ ကူးရင် ချောတယ်။ Screenshot ရိုက်ရာမှာလည်း ဒါပဲ သုံးတယ်။
related: [CreateCompatibleBitmap, SelectObject, BitBlt, DeleteDC]
pitfalls:
  - "ဆောက်ပြီးရင် DeleteDC နဲ့ ပိတ်ရတယ် — ReleaseDC မဟုတ်ဘူး။"
  - "အသစ်ဆောက်တဲ့ memory DC ထဲမှာ 1x1 monochrome bitmap ပဲ ပါလာတယ် — ကိုယ့် bitmap ကို SelectObject နဲ့ အရင် ထည့်ရတယ်၊ မဟုတ်ရင် ဆွဲသမျှ ပျောက်နေမယ်။"
  - "NULL ပေးရင် screen နဲ့ compatible ဖြစ်တဲ့ DC ရတယ်။"
keywords: [memory dc, double buffer, offscreen, နောက်ကွယ်ဆွဲ, screenshot]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC CreateCompatibleDC(
  HDC hdc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HDC | ဘယ် device နဲ့ အမျိုးအစားတူချင်လဲ။ Screen ဆို window DC ပေး၊ `NULL` ဆို screen နဲ့ တူတာ ရတယ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — device context လက်မှတ်။ ရတဲ့နေရာ: GetDC / BeginPaint / CreateCompatibleDC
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

အောင်မြင်ရင် memory DC ရဲ့ HDC။ ကျရင် `NULL` — `GetLastError()` စစ်။

## Example

```c
HDC hdc = GetDC(hwnd);
HDC mem = CreateCompatibleDC(hdc);
HBITMAP bmp = CreateCompatibleBitmap(hdc, 800, 600);
HGDIOBJ old = SelectObject(mem, bmp);
/* mem ထဲမှာ စိတ်ကြိုက် ဆွဲ */
BitBlt(hdc, 0, 0, 800, 600, mem, 0, 0, SRCCOPY);
SelectObject(mem, old);
DeleteObject(bmp);
DeleteDC(mem);
ReleaseDC(hwnd, hdc);
```
