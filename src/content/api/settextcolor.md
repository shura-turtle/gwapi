---
name: SetTextColor
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  နောက်ဆွဲမယ့် စာသားတွေရဲ့ အရောင် သတ်မှတ်တာ။
why_use: >-
  စာအရောင် ပြောင်းတဲ့ လမ်း — font က အရောင် မပါဘူး၊ <b>DC ရဲ့ setting က ဆုံးဖြတ်တယ်</b>။
related: [SetBkMode, TextOutW, DrawTextW]
pitfalls:
  - "နောက်ခံ အရောင်က သီးခြား — SetBkColor နဲ့ သတ်မှတ်ရတယ်၊ TRANSPARENT mode ဆို မလိုဘူး။"
  - "အဟောင်း အရောင် ပြန်ရတယ် — သိမ်းပြီး ပြန်ထားလို့ရတယ်။"
keywords: [text color, စာအရောင်]
last_updated: "2026-12-30"
---

## Prototype

```c
COLORREF SetTextColor(
  HDC      hdc,
  COLORREF color
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | DC |
| color | <span class="sal sal-in">[in]</span> | COLORREF | စာအရောင် RGB(r,g,b) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### COLORREF — အရောင် တန်ဖိုး

`RGB(r,g,b)` macro နဲ့ ဆောက်တယ် — တန်ဖိုးက `0x00BBGGRR` (အနီက အောက်ဆုံး byte)။ ဥပမာ `RGB(255,0,0)` = `0x000000FF` အနီ၊ `RGB(0,0,255)` = `0x00FF0000` အပြာ။ HTML အရောင် `#RRGGBB` နဲ့ byte အစဉ် ပြောင်းပြန် ဖြစ်နေတာ သတိထား။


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

အရင် စာအရောင်ကို ပြန်ပေးတယ်။ ကျရင် `CLR_INVALID`။

## Example

```c
COLORREF old = SetTextColor(hdc, RGB(200, 0, 0));
TextOutW(hdc, 10, 10, L"အနီစာ", 5);
SetTextColor(hdc, old);
```
