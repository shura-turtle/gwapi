---
name: Rectangle
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ထောင့်မှန်လေးထောင့် ဆွဲတာ — ဘောင်ကို လက်ရှိ pen နဲ့၊ အတွင်းကို လက်ရှိ brush နဲ့ ဖြည့်တယ်။
why_use: >-
  အခြေခံ ပုံသဏ္ဍာန် — <b>အရောင်က parameter မဟုတ်ဘူး၊ DC ထဲ select လုပ်ထားတဲ့ pen/brush က ဆုံးဖြတ်တယ်</b>။ ဒါက GDI ရဲ့ အဓိက အတွေးအခေါ်ပဲ။
related: [Ellipse, FillRect, FrameRect, CreatePen, CreateSolidBrush]
pitfalls:
  - "right/bottom နေရာက မပါဘူး — Rectangle(hdc,0,0,100,100) က 100x100 ပဲ၊ ဘောင်က အတွင်းဘက်မှာ ဆွဲတယ်။"
  - "ဘောင် မလိုချင်ရင် PS_NULL pen (သို့ NULL_PEN stock) select လုပ်၊ အတွင်း မဖြည့်ချင်ရင် NULL_BRUSH သုံး။"
keywords: [rectangle, လေးထောင့်ဆွဲ, box ဆွဲ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Rectangle(
  HDC hdc,
  int left,
  int top,
  int right,
  int bottom
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| left, top | <span class="sal sal-in">[in]</span> | int | အပေါ်ဘယ် ထောင့် |
| right, bottom | <span class="sal sal-in">[in]</span> | int | အောက်ညာ ထောင့် (မပါ) |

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
SelectObject(hdc, GetStockObject(NULL_PEN)); /* ဘောင် မရှိ */
HBRUSH br = CreateSolidBrush(RGB(255, 200, 0));
HGDIOBJ old = SelectObject(hdc, br);
Rectangle(hdc, 10, 10, 210, 110);
SelectObject(hdc, old);
DeleteObject(br);
```
