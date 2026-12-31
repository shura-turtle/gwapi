---
name: PatBlt
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  လက်ရှိ brush pattern နဲ့ ထောင့်မှန်ကွက် တစ်ခုကို ဖြည့်တာ (သို့ ပြောင်းပြန်လှန်/အဖြူ/အမည်း လုပ်တာ) — source ပုံ မလိုဘူး။
why_use: >-
  နောက်ခံ ရှင်းတာ၊ ကွက် ဖြည့်တာအတွက် BitBlt ထက် လွယ်တယ် — <b>WHITENESS/BLACKNESS နဲ့ bitmap ရှင်းတာ အသုံးအများဆုံး</b>။
related: [BitBlt, CreateSolidBrush, FillRect]
pitfalls:
  - "PATCOPY ဆိုရင် DC ထဲက brush အရောင်နဲ့ ဖြည့်တယ်။"
  - "ROP တွေထဲက pattern/destination ပဲ ပါတဲ့ အနည်းငယ်ပဲ အဓိပ္ပာယ် ရှိတယ် (PATCOPY, PATINVERT, DSTINVERT, BLACKNESS, WHITENESS)။"
keywords: [patblt, ကွက်ဖြည့်, နောက်ခံရှင်း, whiteness]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PatBlt(
  HDC   hdc,
  int   x,
  int   y,
  int   w,
  int   h,
  DWORD rop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဖြည့်မယ့် DC |
| x, y | <span class="sal sal-in">[in]</span> | int | အပေါ်ဘယ် ထောင့် |
| w, h | <span class="sal sal-in">[in]</span> | int | အကျယ်/အမြင့် |
| rop | <span class="sal sal-in">[in]</span> | DWORD | PATCOPY / WHITENESS စသဖြင့် |

## Values

**[ROP code Values →](/gwapi/api/patblt/values/)**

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

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
PatBlt(mem, 0, 0, 800, 600, WHITENESS); /* အဖြူ ရှင်း */
HBRUSH br = CreateSolidBrush(RGB(0, 120, 215));
HGDIOBJ old = SelectObject(hdc, br);
PatBlt(hdc, 10, 10, 100, 50, PATCOPY);
SelectObject(hdc, old);
DeleteObject(br);
```
