---
name: MoveToEx
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  လက်ရှိ ဆွဲနေရာ (current position) ကို နေရာအသစ် ရွှေ့တာ — မျဉ်းမဆွဲဘဲ ကလောင် မြှောက်ပြီး ရွှေ့သလို။ LineTo က ဒီနေရာကနေ စဆွဲတယ်။
why_use: >-
  LineTo နဲ့ အတွဲလိုက် သုံးရတယ် — <b>MoveToEx က စမှတ်၊ LineTo က ဆက်ဆွဲ</b>။
related: [LineTo, CreatePen]
pitfalls:
  - "အရင်နေရာ မလိုရင် lppt NULL ပေး။"
  - "Rectangle/Ellipse/TextOut က current position ကို မသုံးဘူး၊ မပြောင်းဘူး (TA_UPDATECP မပါရင်)။"
keywords: [move to, စမှတ် ရွှေ့, current position]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL MoveToEx(
  HDC     hdc,
  int     x,
  int     y,
  LPPOINT lppt
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| x, y | <span class="sal sal-in">[in]</span> | int | နေရာအသစ် |
| lppt | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPPOINT | အရင်နေရာ ထည့်ပေးမယ့်နေရာ — NULL ဖြစ်နိုင် |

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
| `POINT` | နေရာ — x, y |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
MoveToEx(hdc, 10, 10, NULL);
LineTo(hdc, 110, 10);
LineTo(hdc, 110, 60);
```
