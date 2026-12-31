---
name: FillRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ထောင့်မှန်ကွက် တစ်ခုကို ပေးလိုက်တဲ့ brush နဲ့ ဖြည့်တာ — Rectangle နဲ့ မတူတာက brush ကို parameter အဖြစ် တိုက်ရိုက် ပေးရပြီး ဘောင် မဆွဲဘူး။
why_use: >-
  နောက်ခံ ဖြည့်တာ၊ ရွေးထားတဲ့ နေရာ highlight လုပ်တာတွေမှာ အလွယ်ဆုံး — <b>stock brush ကို (HBRUSH)(COLOR_WINDOW+1) လို system color brush အဖြစ်လည်း ပေးလို့ရတယ်</b>။
related: [FrameRect, Rectangle, CreateSolidBrush, GetStockObject]
pitfalls:
  - "System color brush ပေးချင်ရင် (HBRUSH)(INT_PTR)(COLOR_BTNFACE + 1) ပုံစံ — +1 မေ့တာ အဖြစ်များတယ်။"
  - "right/bottom မပါဘူး။"
keywords: [fill rect, ကွက်ဖြည့်, နောက်ခံဖြည့်, highlight]
last_updated: "2026-12-30"
---

## Prototype

```c
int FillRect(
  HDC        hDC,
  const RECT *lprc,
  HBRUSH     hbr
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDC | <span class="sal sal-in">[in]</span> | HDC | DC |
| lprc | <span class="sal sal-in">[in]</span> | const RECT* | ဖြည့်မယ့် ကွက် |
| hbr | <span class="sal sal-in">[in]</span> | HBRUSH | brush — stock/system color brush ဖြစ်နိုင် |

## Values

**[System color Values →](/gwapi/api/fillrect/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hDC`** — device context လက်မှတ်
- **`hbr`** — brush လက်မှတ်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `RECT` | ထောင့်မှန် နေရာ — `left, top, right, bottom`။ right/bottom က မပါဘူး (exclusive) — အကျယ်က `right-left` |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
RECT rc = {10, 10, 210, 110};
FillRect(hdc, &rc, (HBRUSH)(COLOR_WINDOW + 1));
HBRUSH br = CreateSolidBrush(RGB(255, 220, 0));
RECT rc2 = {20, 20, 100, 60};
FillRect(hdc, &rc2, br);
DeleteObject(br);
```
