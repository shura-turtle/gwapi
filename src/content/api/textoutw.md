---
name: TextOutW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  နေရာ (x,y) ကနေ စ၍ စာသားတစ်ကြောင်း ဆွဲတာ — အရောင်က SetTextColor၊ နောက်ခံက SetBkMode/SetBkColor၊ font က DC ထဲက font။
why_use: >-
  စာဆွဲတဲ့ အခြေခံ အကျဆုံး API။ <b>စာလုံး အရေအတွက်ကို ကိုယ်တိုင် ပေးရတယ်</b> (NULL အဆုံးသတ် မဟုတ်ဘူး) — မြန်မာစာ ဆိုရင် UTF-16 code unit အရေအတွက်ကို ရေတွက်ရတယ်၊ lstrlenW သုံး။
related: [DrawTextW, SetTextColor, SetBkMode, CreateFontW, GetTextMetricsW]
pitfalls:
  - "cch က စာလုံး အရေအတွက် — -1 ပေးလို့ မရဘူး (DrawTextW နဲ့ မတူဘူး)။"
  - "စာကို ညာကပ်/အလယ်ချ လိုချင်ရင် SetTextAlign ပြောင်းရတယ်၊ မဟုတ်ရင် DrawTextW က ပိုလွယ်တယ်။"
  - "မြန်မာစာ ပေါင်းစပ်စာလုံး (complex script) ကို GDI က Uniscribe မပါရင် ပုံပျက်နိုင်တယ်။"
keywords: [text out, စာဆွဲ, စာရေး, draw text]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TextOutW(
  HDC     hdc,
  int     x,
  int     y,
  LPCWSTR lpString,
  int     cch
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| x, y | <span class="sal sal-in">[in]</span> | int | စဆွဲမယ့် နေရာ (ပုံမှန် အပေါ်ဘယ်) |
| lpString | <span class="sal sal-in">[in]</span> | LPCWSTR | စာသား |
| cch | <span class="sal sal-in">[in]</span> | int | စာလုံး အရေအတွက် |

## Values

**[စာဆွဲ ချိန်ညှိမှု Values →](/gwapi/api/textoutw/values/)**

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
| `LPCWSTR` | Unicode စာသား လိပ်စာ (ဖတ်ပဲ ဖတ်တယ်) |


## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
SetTextColor(hdc, RGB(0, 0, 0));
SetBkMode(hdc, TRANSPARENT);
const wchar_t *s = L"Hello gwapi";
TextOutW(hdc, 10, 10, s, lstrlenW(s));
```
