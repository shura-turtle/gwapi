---
name: BitBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Bitmap တစ်နေရာက pixel ထောင့်မှန်ကွက်ကို နောက်တစ်နေရာကို ဒီအတိုင်း (သို့ ROP နဲ့ ပေါင်းပြီး) ကူးချတာ။ Screen capture၊ double-buffer ကူးချ၊ sprite ဆွဲတာတွေရဲ့ အခြေခံ။
why_use: >-
  Pixel ကူးတာ အမြန်ဆုံး လမ်း — <b>screenshot ဆိုတာ screen DC ကနေ memory DC ကို BitBlt ကူးတာပဲ</b>။ ROP code ပြောင်းရင် mask/XOR လို effect တွေ ရတယ်။
related: [StretchBlt, PatBlt, CreateCompatibleDC, GetPixel]
pitfalls:
  - "Source DC ထဲမှာ bitmap select လုပ်ထားမှ ကူးလို့ရတယ်။"
  - "အရွယ်အစား ပြောင်းကူးချင်ရင် ဒါ မရဘူး — StretchBlt သုံး။"
  - "Layered/transparent window တွေ ပါချင်ရင် CAPTUREBLT ထည့်တွဲ။"
keywords: [bitblt, screenshot, pixel ကူး, screen capture, sprite]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL BitBlt(
  HDC   hdc,
  int   x,
  int   y,
  int   cx,
  int   cy,
  HDC   hdcSrc,
  int   x1,
  int   y1,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | လက်ခံမယ့် DC |
| x, y | <span class="sal sal-in">[in]</span> | int | လက်ခံဘက် အပေါ်ဘယ်ထောင့် |
| cx, cy | <span class="sal sal-in">[in]</span> | int | ကူးမယ့် အကျယ်/အမြင့် |
| hdcSrc | <span class="sal sal-in">[in]</span> | HDC | အရင်းအမြစ် DC |
| x1, y1 | <span class="sal sal-in">[in]</span> | int | အရင်းအမြစ်ဘက် အပေါ်ဘယ်ထောင့် |
| rop | <span class="sal sal-in">[in]</span> | DWORD | ပေါင်းနည်း — ပုံမှန် SRCCOPY |

## Values

**[ROP code Values →](/gwapi/api/bitblt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc / hdcSrc`** — လက်ခံဘက် / အရင်းအမြစ် DC လက်မှတ်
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
/* screen တစ်ခုလုံး ဖမ်း */
HDC screen = GetDC(NULL);
HDC mem = CreateCompatibleDC(screen);
HBITMAP bmp = CreateCompatibleBitmap(screen, 1920, 1080);
HGDIOBJ old = SelectObject(mem, bmp);
BitBlt(mem, 0, 0, 1920, 1080, screen, 0, 0, SRCCOPY | CAPTUREBLT);
SelectObject(mem, old);
DeleteDC(mem); DeleteObject(bmp); ReleaseDC(NULL, screen);
```
