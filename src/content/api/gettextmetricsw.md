---
name: GetTextMetricsW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  DC ထဲက လက်ရှိ font ရဲ့ အတိုင်းအတာတွေ — စာလုံး အမြင့်၊ ပျမ်းမျှ အကျယ်၊ ascent/descent — ကို TEXTMETRICW struct ထဲ ထည့်ပေးတာ။
why_use: >-
  စာကြောင်း အကွာ တွက်တာ၊ scroll ပမာဏ သတ်မှတ်တာ၊ layout ချတာတွေမှာ လိုတယ် — <b>font အရွယ် မှန်းမဆွဲဘဲ တိုင်းပြီး ဆွဲဖို့</b>။
related: [CreateFontW, TextOutW, DrawTextW]
pitfalls:
  - "DC ထဲမှာ font select လုပ်ထားပြီးမှ ခေါ်ရတယ် — မဟုတ်ရင် default font ရဲ့ တိုင်းတာပဲ ရမယ်။"
  - "tmHeight = tmAscent + tmDescent၊ စာကြောင်း အကွာအတွက် tmHeight + tmExternalLeading သုံး။"
keywords: [text metrics, font အတိုင်း, စာအမြင့်, ascent descent]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetTextMetricsW(
  HDC           hdc,
  LPTEXTMETRICW lptm
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | font ထည့်ထားတဲ့ DC |
| lptm | <span class="sal sal-out">[out]</span> | LPTEXTMETRICW | အတိုင်းအတာ ထည့်ပေးမယ့် struct |

## Values

**[TEXTMETRICW အရေးကြီး field များ Values →](/gwapi/api/gettextmetricsw/values/)**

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
| `TEXTMETRICW` | Font အတိုင်းအတာတွေ စုထားတဲ့ struct |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
TEXTMETRICW tm;
GetTextMetricsW(hdc, &tm);
int lineHeight = tm.tmHeight + tm.tmExternalLeading;
TextOutW(hdc, 10, 10, L"line 1", 6);
TextOutW(hdc, 10, 10 + lineHeight, L"line 2", 6);
```
