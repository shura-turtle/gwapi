---
name: CreateCompatibleBitmap
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ပေးလိုက်တဲ့ DC နဲ့ အရောင် format တူတဲ့ bitmap (ပုံ) အသစ် ဆောက်တာ။ Memory DC ထဲ ထည့်ပြီး ဆွဲဖို့ စာရွက်အလွတ် လုပ်ပေးတာ။
why_use: >-
  Memory DC မှာ ဆွဲဖို့နေရာ မရှိသေးဘူး — <b>bitmap က တကယ့် pixel တွေ သိမ်းတဲ့နေရာ</b>။ DC နဲ့ format တူမှ BitBlt ကူးတာ မြန်ပြီး အရောင် မပျက်ဘူး။
related: [CreateCompatibleDC, SelectObject, DeleteObject, CreateDIBSection]
pitfalls:
  - "Memory DC ကိုယ်တိုင်ကို ပေးပြီး ဆောက်ရင် 1-bit monochrome bitmap ပဲ ရမယ် — မူရင်း screen/window DC ကို ပေးရတယ်။ ဒါက အဖြစ်အများဆုံး အမှား။"
  - "Width/height 0 ပေးလို့ မရဘူး။"
  - "သုံးပြီးရင် DC ထဲက ထုတ်ပြီးမှ (SelectObject နဲ့ အဟောင်းပြန်ထည့်) DeleteObject လုပ်ရတယ်။"
keywords: [bitmap ဆောက်, offscreen bitmap, double buffer, ပုံအလွတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
HBITMAP CreateCompatibleBitmap(
  HDC hdc,
  int cx,
  int cy
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | အရောင် format ယူမယ့် DC — screen/window DC ပေး |
| cx | <span class="sal sal-in">[in]</span> | int | အကျယ် pixel |
| cy | <span class="sal sal-in">[in]</span> | int | အမြင့် pixel |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — device context လက်မှတ်
- **`HBITMAP (return)`** — bitmap လက်မှတ် — DeleteObject နဲ့ ဖျက်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `HBITMAP` | Bitmap (pixel ပုံ) ရဲ့ လက်မှတ် |


## Return value

အောင်မြင်ရင် HBITMAP။ ကျရင် `NULL`။ Bitmap အထဲက pixel တွေက မသတ်မှတ်ရသေးဘူး (garbage) — အရင် ဖြည့်ဆွဲရတယ်။

## Example

```c
HDC hdc = GetDC(hwnd);
HBITMAP bmp = CreateCompatibleBitmap(hdc, 400, 300);
HDC mem = CreateCompatibleDC(hdc);
HGDIOBJ old = SelectObject(mem, bmp);
PatBlt(mem, 0, 0, 400, 300, WHITENESS); /* အဖြူ အရင်ဖြည့် */
SelectObject(mem, old);
DeleteDC(mem);
DeleteObject(bmp);
ReleaseDC(hwnd, hdc);
```
