---
name: DeleteObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ်ဆောက်ထားတဲ့ pen / brush / font / bitmap / region / palette ကို ဖျက်ပြီး memory ပြန်လွှတ်တာ။
why_use: >-
  GDI object တွေက process တစ်ခုကို အကန့်အသတ် (ပုံမှန် 10,000) ပဲ ရှိတယ် — <b>မဖျက်ဘဲ ဆောက်နေရင် တစ်နေ့ ဆောက်လို့မရတော့ဘဲ window တွေ ပုံပျက်ကုန်မယ်</b>။ ဆောက်သူက ဖျက်ရတယ်။
related: [SelectObject, CreateSolidBrush, CreatePen, DeleteDC, GetStockObject]
pitfalls:
  - "DC ထဲ select လုပ်ထားဆဲ object ကို ဖျက်လို့ မရဘူး — အဟောင်း ပြန်ထည့်ပြီးမှ ဖျက်။"
  - "GetStockObject က ရတဲ့ stock object ကို ဖျက်စရာ မလိုဘူး (ဖျက်လည်း Windows က လျစ်လျူရှုတယ်)။"
  - "CloseHandle နဲ့ ဖျက်လို့ မရဘူး — GDI object က kernel handle မဟုတ်ဘူး။"
keywords: [delete object, gdi leak, pen ဖျက်, brush ဖျက်, font ဖျက်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteObject(
  HGDIOBJ ho
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ho | <span class="sal sal-in">[in]</span> | HGDIOBJ | ဖျက်မယ့် pen/brush/font/bitmap/region/palette |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ho`** — ဖျက်မယ့် GDI object လက်မှတ်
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

အောင်မြင်ရင် nonzero။ ကျရင် 0 — object က DC ထဲမှာ ရှိနေသေးတာ ဖြစ်နိုင်တယ်။

## Example

```c
HBRUSH br = CreateSolidBrush(RGB(0,128,255));
HGDIOBJ old = SelectObject(hdc, br);
Ellipse(hdc, 0, 0, 100, 100);
SelectObject(hdc, old);
DeleteObject(br);   /* ဒီအဆင့်မှ ဖျက်လို့ရတယ် */
```
