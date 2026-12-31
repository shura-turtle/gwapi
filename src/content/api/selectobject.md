---
name: SelectObject
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Pen / brush / font / bitmap / region တစ်ခုကို DC ထဲ ထည့်ပြီး နောက်ဆွဲသမျှ အဲဒါနဲ့ ဆွဲအောင် လုပ်တာ။ အရင်က ရှိခဲ့တဲ့ object ကို ပြန်ပေးတယ်။
why_use: >-
  GDI မှာ ဆွဲတဲ့ကိရိယာ လဲလှယ်တဲ့ တစ်ခုတည်းသော လမ်း — <b>အနီရောင် pen နဲ့ ဆွဲချင်ရင် အရင် SelectObject လုပ်ရတယ်</b>။ DC တစ်ခုမှာ အမျိုးအစားတစ်ခုကို တစ်ခုပဲ ထည့်ထားလို့ရတယ်။
related: [DeleteObject, CreateSolidBrush, CreatePen, CreateFontW, GetStockObject]
pitfalls:
  - "ပြန်ရတဲ့ အဟောင်း object ကို သိမ်းထားပြီး ပြီးရင် ပြန်ထည့်ရတယ် — မဟုတ်ရင် ကိုယ့် object ကို DeleteObject လုပ်လို့ မရဘူး (DC ထဲ ရှိနေတုန်း ဖျက်ရင် ကျတယ်)။"
  - "Region ကို select လုပ်ရင် return က object မဟုတ်ဘဲ SIMPLEREGION/COMPLEXREGION/NULLREGION ဆိုတဲ့ အမျိုးအစား ကိန်း ပြန်တယ်။"
  - "တခြား thread က DC ထဲ ထည့်ထားတဲ့ object ကို ဒီ DC ထဲ ထည့်လို့ မရဘူး။"
keywords: [select object, pen လဲ, brush လဲ, font လဲ, bitmap ထည့်]
last_updated: "2026-12-30"
---

## Prototype

```c
HGDIOBJ SelectObject(
  HDC     hdc,
  HGDIOBJ h
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| h | <span class="sal sal-in">[in]</span> | HGDIOBJ | ထည့်မယ့် pen/brush/font/bitmap/region |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Region select လုပ်ရင် ပြန်ရတဲ့ တန်ဖိုး

| Name | Hex | Meaning |
|---|---|---|
| `NULLREGION` | `0x1 (1)` | Region က ဗလာ |
| `SIMPLEREGION` | `0x2 (2)` | ထောင့်မှန် တစ်ခုတည်း |
| `COMPLEXREGION` | `0x3 (3)` | ရှုပ်ထွေးတဲ့ ပုံသဏ္ဍာန် |
| `ERROR` | `0x0 (0)` | ကျတယ် (region အတွက်) |


## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — device context လက်မှတ်
- **`h`** — ထည့်မယ့် GDI object လက်မှတ်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `HPEN` / `HBRUSH` / `HFONT` | Pen / brush / font လက်မှတ် — အားလုံး HGDIOBJ အဖြစ် ပေးလို့ရတယ် |


## Return value

အရင်က DC ထဲမှာ ရှိခဲ့တဲ့ တူညီအမျိုးအစား object ကို ပြန်ပေးတယ် — သိမ်းထားပြီး နောက်ပြန်ထည့်ဖို့။ ကျရင် `NULL` (region ဆို `ERROR` = 0)။

## Example

```c
HPEN pen = CreatePen(PS_SOLID, 2, RGB(255,0,0));
HGDIOBJ oldPen = SelectObject(hdc, pen);
Rectangle(hdc, 10, 10, 110, 60);   /* အနီဘောင် */
SelectObject(hdc, oldPen);          /* အဟောင်း ပြန်ထည့် */
DeleteObject(pen);
```
