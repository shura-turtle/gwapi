---
name: GetObjectW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  GDI object တစ်ခုရဲ့ အချက်အလက် (bitmap အရွယ်၊ pen အရောင်၊ font အချက်) ကို struct ထဲ ထုတ်ပေးတာ။
why_use: >-
  Bitmap အကျယ်/အမြင့် မသိတဲ့အခါ၊ font က ဘာလဲ စစ်တဲ့အခါ သုံးတယ် — <b>object အမျိုးအစားအလိုက် struct မတူဘူး</b> (BITMAP / LOGPEN / LOGBRUSH / LOGFONTW)။
related: [CreateCompatibleBitmap, GetDIBits, SelectObject]
pitfalls:
  - "Buffer အရွယ် မှားရင် ကျတယ် — အရင် pv NULL, cb 0 နဲ့ ခေါ်ပြီး လိုတဲ့ အရွယ် မေးလို့ရတယ်။"
  - "DC/region အချက်အလက် ဒါနဲ့ မရဘူး။"
keywords: [get object, bitmap အရွယ်, object အချက်]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetObjectW(
  HANDLE h,
  int    c,
  LPVOID pv
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| h | <span class="sal sal-in">[in]</span> | HANDLE | GDI object လက်မှတ် |
| c | <span class="sal sal-in">[in]</span> | int | buffer အရွယ် byte |
| pv | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အချက် ထည့်မယ့် struct — NULL ဆို လိုတဲ့ အရွယ် ပြန်ပေး |

## Values

**[Object အမျိုးအစားအလိုက် struct, Object type Values →](/gwapi/api/getobjectw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`h`** — GDI object လက်မှတ် (pen/brush/font/bitmap)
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

ထည့်လိုက်တဲ့ byte အရေအတွက်။ pv NULL ဆို လိုတဲ့ buffer အရွယ်။ ကျရင် 0။

## Example

```c
BITMAP bm;
GetObjectW(bmp, sizeof(bm), &bm);
/* bm.bmWidth, bm.bmHeight သုံးလို့ရပြီ */
```
