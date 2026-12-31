---
name: LineTo
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  လက်ရှိ နေရာကနေ ပေးတဲ့ နေရာအထိ လက်ရှိ pen နဲ့ မျဉ်းဖြောင့် ဆွဲပြီး လက်ရှိနေရာကို အဲဒီအဆုံးကို ရွှေ့တာ။
why_use: >-
  မျဉ်း၊ graph၊ ပုံသဏ္ဍာန် ဘောင်တွေ ဆွဲဖို့ အခြေခံ — MoveToEx နဲ့ တွဲသုံး။
related: [MoveToEx, CreatePen, Rectangle]
pitfalls:
  - "အဆုံးမှတ် pixel ကို မဆွဲဘူး — မျဉ်းနှစ်ခု ဆက်တဲ့အခါ ထောင့်မှာ အပေါက် မဖြစ်အောင် ဒီလို လုပ်ထားတာ။"
  - "Pen ပုံစံ/အရောင်/အထူက DC ထဲက pen။"
keywords: [line to, မျဉ်းဆွဲ, line draw]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LineTo(
  HDC hdc,
  int x,
  int y
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| x, y | <span class="sal sal-in">[in]</span> | int | မျဉ်း အဆုံးမှတ် (ဒီ pixel ကိုယ် မပါ) |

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
HPEN pen = CreatePen(PS_SOLID, 3, RGB(0, 0, 255));
HGDIOBJ old = SelectObject(hdc, pen);
MoveToEx(hdc, 10, 100, NULL);
LineTo(hdc, 200, 20);
SelectObject(hdc, old);
DeleteObject(pen);
```
