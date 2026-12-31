---
name: CreateFontW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  အရွယ်၊ အထူ (bold)၊ စောင်း၊ font နာမည် သတ်မှတ်ပြီး font အသစ် ဆောက်တာ။ Parameter 14 ခု ရှိလို့ ကြောက်စရာ ကောင်းပေမယ့် အများစုက 0 ပေးရုံပဲ။
why_use: >-
  ကိုယ့် UI စာသား ပုံစံ လိုချင်ရင် ဒါပဲ — <b>အရွယ်က အနှုတ် ပေးရင် စာလုံး အမြင့် အတိအကျ၊ အပေါင်း ပေးရင် cell အမြင့်</b> ဆိုတာ အရေးကြီးဆုံး အချက်။ မြန်မာစာအတွက် Myanmar font နာမည် (ဥပမာ Myanmar Text) ပေးရတယ်။
related: [SelectObject, DeleteObject, GetTextMetricsW, GetStockObject]
pitfalls:
  - "cHeight အနှုတ် = em အမြင့် အတိအကျ (ပုံမှန် ဒီလိုသုံး၊ ဥပမာ -16)။ 0 ဆို default အရွယ်။"
  - "တောင်းတဲ့ font မရှိရင် Windows က အနီးစပ်ဆုံး တစ်ခုကို အစားထိုး ပေးတယ် — error မကျဘူး၊ ဒါကြောင့် ပုံပျက်နေမှ သိရတတ်တယ်။"
  - "ဆောက်တိုင်း DeleteObject လုပ်။ WM_PAINT တိုင်း အသစ်ဆောက်တာ နှေးတယ် — တစ်ခါဆောက်ပြီး သိမ်းထား။"
keywords: [create font, font ဆောက်, bold စာ, စာလုံးအရွယ်]
last_updated: "2026-12-30"
---

## Prototype

```c
HFONT CreateFontW(
  int     cHeight,
  int     cWidth,
  int     cEscapement,
  int     cOrientation,
  int     cWeight,
  DWORD   bItalic,
  DWORD   bUnderline,
  DWORD   bStrikeOut,
  DWORD   iCharSet,
  DWORD   iOutPrecision,
  DWORD   iClipPrecision,
  DWORD   iQuality,
  DWORD   iPitchAndFamily,
  LPCWSTR pszFaceName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| cHeight | <span class="sal sal-in">[in]</span> | int | အမြင့် — အနှုတ် ဆို စာလုံး အမြင့် အတိအကျ |
| cWidth | <span class="sal sal-in">[in]</span> | int | ပျမ်းမျှ အကျယ် — 0 ဆို အလိုအလျောက် |
| cEscapement | <span class="sal sal-in">[in]</span> | int | စာကြောင်း စောင်းထောင့် (ဒီဂရီ x10) |
| cOrientation | <span class="sal sal-in">[in]</span> | int | စာလုံးတစ်ခုချင်း စောင်းထောင့် (x10) |
| cWeight | <span class="sal sal-in">[in]</span> | int | အထူ FW_* (400 ပုံမှန်၊ 700 bold) |
| bItalic | <span class="sal sal-in">[in]</span> | DWORD | စောင်း မလား |
| bUnderline | <span class="sal sal-in">[in]</span> | DWORD | အောက်မျဉ်း မလား |
| bStrikeOut | <span class="sal sal-in">[in]</span> | DWORD | ဖြတ်မျဉ်း မလား |
| iCharSet | <span class="sal sal-in">[in]</span> | DWORD | Charset — ပုံမှန် DEFAULT_CHARSET |
| iOutPrecision | <span class="sal sal-in">[in]</span> | DWORD | OUT_* — ပုံမှန် OUT_DEFAULT_PRECIS |
| iClipPrecision | <span class="sal sal-in">[in]</span> | DWORD | CLIP_* — ပုံမှန် CLIP_DEFAULT_PRECIS |
| iQuality | <span class="sal sal-in">[in]</span> | DWORD | အရည်အသွေး — CLEARTYPE_QUALITY က ချော |
| iPitchAndFamily | <span class="sal sal-in">[in]</span> | DWORD | Pitch | family — ပုံမှန် DEFAULT_PITCH | FF_DONTCARE |
| pszFaceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Font နာမည် — ဥပမာ L"Segoe UI"၊ L"Myanmar Text" |

## Values

**[အထူ, Charset / Quality / Pitch-Family Values →](/gwapi/api/createfontw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`HFONT (return)`** — font လက်မှတ် — DeleteObject နဲ့ ဖျက်
- **GDI object တွေ CloseHandle နဲ့ မပိတ်ရဘူး** — ကိုယ်ဆောက်ထားတဲ့ pen/brush/font/bitmap/region ကို DeleteObject၊ ကိုယ်ဆောက်ထားတဲ့ DC ကို DeleteDC၊ GetDC/BeginPaint က ရတဲ့ DC ကို ReleaseDC/EndPaint နဲ့ ပြန်အပ်ရတယ်။ Stock object ကို ဘာမှ မလုပ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — DC လက်မှတ်ကို window နေရာမှာ ပေးရင် error ကျတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ လက်မှတ် — ဆွဲတဲ့နေရာ (screen/memory/printer) + လက်ရှိ pen/brush/font/အရောင် setting တွေ စုထားတဲ့ စာရွက်စာတမ်း |
| `HWND` | Window တစ်ခုရဲ့ handle |
| `HGDIOBJ` | GDI object အားလုံး (pen/brush/font/bitmap/region) ကို ကိုယ်စားပြုတဲ့ ယေဘုယျ လက်မှတ် အမျိုးအစား |
| `COLORREF` | အရောင် တန်ဖိုး `0x00BBGGRR` — `RGB(r,g,b)` နဲ့ ဆောက် |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0 |
| `HFONT` | Font လက်မှတ် |


## Return value

အောင်မြင်ရင် HFONT။ ကျရင် `NULL`။

## Example

```c
HFONT font = CreateFontW(-20, 0, 0, 0, FW_BOLD, FALSE, FALSE, FALSE,
    DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS,
    CLEARTYPE_QUALITY, DEFAULT_PITCH | FF_SWISS, L"Segoe UI");
HGDIOBJ old = SelectObject(hdc, font);
TextOutW(hdc, 10, 10, L"Bold စာ", 6);
SelectObject(hdc, old);
DeleteObject(font);
```
