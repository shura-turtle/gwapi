---
name: SetPixel
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  DC ထဲက နေရာတစ်ခု (x,y) ကို အရောင်တစ်ခု ချလိုက်တာ — pixel တစ်လုံး ဆွဲတာ။
why_use: >-
  အစက်ချတာ၊ စမ်းသပ်တာတွေအတွက် လွယ်တယ်။ ဒါပေမယ့် <b>pixel ထောင်ချီ ဆွဲဖို့ ဒါကို loop ပတ်ရင် အရမ်း နှေးတယ်</b> — DIBSection ရဲ့ memory ကို တိုက်ရိုက် ရေးတာက အဆပေါင်းများစွာ မြန်တယ်။
related: [GetPixel, CreateDIBSection, Rectangle]
pitfalls:
  - "ပြန်ရတဲ့ အရောင်က တောင်းတဲ့အရောင်နဲ့ အတိအကျ မတူနိုင်ဘူး — device က အနီးစပ်ဆုံး အရောင်ကို သုံးလိုက်တာ။"
  - "Clipping အပြင်က နေရာဆို ဘာမှ မဖြစ်ဘူး၊ -1 ပြန်တယ်။"
keywords: [set pixel, အစက်ချ, pixel ဆွဲ]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF SetPixel(
  HDC      hdc,
  int      x,
  int      y,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| x, y | <span class="sal sal-in">[in]</span> | int | pixel နေရာ |
| color | <span class="sal sal-in">[in]</span> | COLORREF | ချမယ့် အရောင် — RGB(r,g,b) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### COLORREF — အရောင် တန်ဖိုး

`RGB(r,g,b)` macro နဲ့ ဆောက်တယ် — တန်ဖိုးက `0x00BBGGRR` (အနီက အောက်ဆုံး byte)။ ဥပမာ `RGB(255,0,0)` = `0x000000FF` အနီ၊ `RGB(0,0,255)` = `0x00FF0000` အပြာ။ HTML အရောင် `#RRGGBB` နဲ့ byte အစဉ် ပြောင်းပြန် ဖြစ်နေတာ သတိထား။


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

တကယ် ချလိုက်တဲ့ အရောင် (အနီးစပ်ဆုံး ဖြစ်နိုင်)။ ကျရင် -1။

## Example

```c
for (int x = 0; x < 100; x++)
    SetPixel(hdc, x, 50, RGB(255, 0, 0)); /* အနီ မျဉ်းတို — နှေးတယ် */
```
