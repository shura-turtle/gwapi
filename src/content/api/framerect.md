---
name: FrameRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ထောင့်မှန်ကွက်ရဲ့ ဘောင် (1 pixel အထူ) ကို ပေးတဲ့ brush နဲ့ ဆွဲတာ — အတွင်း မဖြည့်ဘူး။
why_use: >-
  ရွေးထားတဲ့ နေရာ ဘောင်ခတ်ပြတာ၊ focus ကွက် ပြတာတွေမှာ သုံး။ FillRect ရဲ့ အတွဲဖက်။
related: [FillRect, Rectangle, CreateSolidBrush]
pitfalls:
  - "ဘောင်အထူ 1px အသေ — အထူ လိုချင်ရင် Rectangle + pen သုံး။"
  - "Brush ကို select လုပ်စရာ မလိုဘူး၊ parameter အဖြစ် ပေးရုံပဲ။"
keywords: [frame rect, ဘောင်ခတ်, focus ကွက်]
last_updated: "2026-12-30"
---

## Prototype

```c
int FrameRect(
  HDC        hDC,
  const RECT *lprc,
  HBRUSH     hbr
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDC | <span class="sal sal-in">[in]</span> | HDC | DC |
| lprc | <span class="sal sal-in">[in]</span> | const RECT* | ဘောင်ခတ်မယ့် ကွက် |
| hbr | <span class="sal sal-in">[in]</span> | HBRUSH | ဘောင်အရောင် brush |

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
HBRUSH br = CreateSolidBrush(RGB(255, 0, 0));
FrameRect(hdc, &rc, br);
DeleteObject(br);
```
