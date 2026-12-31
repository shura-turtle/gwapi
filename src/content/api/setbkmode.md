---
name: SetBkMode
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  စာဆွဲတဲ့အခါ စာနောက်ခံကို အရောင် ဖြည့်မလား (OPAQUE)၊ နောက်က ပုံကို မြင်ရအောင် ထားမလား (TRANSPARENT) သတ်မှတ်တာ။
why_use: >-
  ပုံပေါ်မှာ စာတင်ရင် <b>TRANSPARENT မလုပ်ရင် စာနောက်မှာ အဖြူကွက်ကြီး ပေါ်နေမယ်</b> — အဖြစ်အများဆုံး GDI အမှားတွေထဲက တစ်ခု။ Hatch brush / dash pen ရဲ့ ကြားနေရာတွေကိုလည်း သက်ရောက်တယ်။
related: [SetTextColor, TextOutW, DrawTextW]
pitfalls:
  - "OPAQUE ဆိုရင် နောက်ခံအရောင်က SetBkColor နဲ့ သတ်မှတ်ထားတဲ့ အရောင်။"
  - "ပြန်ရတဲ့ အဟောင်း mode ကို သိမ်းပြီး ပြန်ထားတာ ကောင်းတဲ့ အလေ့အထ။"
keywords: [background mode, နောက်ခံ ဖောက်, transparent text]
last_updated: "2026-12-30"
---

## Prototype

```c
int SetBkMode(
  HDC hdc,
  int mode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| mode | <span class="sal sal-in">[in]</span> | int | TRANSPARENT သို့ OPAQUE |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### mode တန်ဖိုး

| Name | Hex | Meaning |
|---|---|---|
| `TRANSPARENT` | `0x1 (1)` | နောက်ခံ မဖြည့်ဘူး — နောက်ကပုံ မြင်ရတယ် |
| `OPAQUE` | `0x2 (2)` | နောက်ခံ အရောင် ဖြည့်တယ် (ပုံမှန်) |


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

အရင် mode ကို ပြန်ပေးတယ်။ ကျရင် 0။

## Example

```c
int oldMode = SetBkMode(hdc, TRANSPARENT);
TextOutW(hdc, 10, 10, L"ပုံပေါ်ကစာ", 9);
SetBkMode(hdc, oldMode);
```
