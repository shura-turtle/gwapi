---
name: DrawTextW
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  ထောင့်မှန်ကွက် တစ်ခုထဲမှာ စာကို အလယ်ချ/ညာကပ်/စာကြောင်းချိုး (word wrap) ပြီး ဆွဲတာ။ TextOutW ထက် အဆင့်မြင့်တယ်။
why_use: >-
  UI စာသားတွေ — ခလုတ်စာ၊ label၊ စာပိုဒ် — အတွက် ဒါက အသုံးအများဆုံး။ <b>DT_CALCRECT နဲ့ အရင် တိုင်းပြီး နေရာ ဘယ်လောက် လိုလဲ တွက်လို့လည်း ရတယ်</b> (မဆွဲဘဲ)။
related: [TextOutW, FillRect, GetClientRect, SetTextColor]
pitfalls:
  - "cchText -1 ပေးရင် NULL အဆုံးသတ်အထိ ဖတ်တယ်။"
  - "DT_SINGLELINE ပါရင် DT_VCENTER/DT_BOTTOM အလုပ်လုပ်တယ်၊ မပါရင် စာကြောင်း အများကြီး အဖြစ် ဆွဲတယ်။"
  - "lprc ကို DT_CALCRECT မှာ ပြင်ပေးတယ် — မူရင်း ကွက် ပျက်မသွားအောင် copy ပေး။"
  - "& သင်္ကေတက underline shortcut ဖြစ်သွားတယ် — စာအတိုင်း ပြချင်ရင် DT_NOPREFIX ထည့် (သို့ && ရေး)။"
keywords: [draw text, စာအလယ်ချ, word wrap, စာကြောင်းချိုး]
last_updated: "2026-12-30"
---

## Prototype

```c
int DrawTextW(
  HDC     hdc,
  LPCWSTR lpchText,
  int     cchText,
  LPRECT  lprc,
  UINT    format
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဆွဲမယ့် DC |
| lpchText | <span class="sal sal-in">[in]</span> | LPCWSTR | စာသား |
| cchText | <span class="sal sal-in">[in]</span> | int | စာလုံး အရေအတွက် — -1 ဆို NULL အထိ |
| lprc | <span class="sal sal-inout">[in, out]</span> | LPRECT | ဆွဲမယ့် ကွက် |
| format | <span class="sal sal-in">[in]</span> | UINT | DT_* flag တွေ | နဲ့ တွဲ |

## Values

**[format (DT_*) Values →](/gwapi/api/drawtextw/values/)**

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
| `RECT` | ထောင့်မှန် နေရာ — `left, top, right, bottom`။ right/bottom က မပါဘူး (exclusive) — အကျယ်က `right-left` |
| `LPRECT` | RECT ရဲ့ လိပ်စာ — API က ဖတ်လည်း ဖတ်၊ ပြင်လည်း ပြင်နိုင်တယ် |


## Return value

ဆွဲလိုက်တဲ့ စာရဲ့ အမြင့် (pixel)။ DT_CALCRECT ဆိုရင်လည်း အမြင့်ပဲ ပြန်ပြီး lprc ကို လိုတဲ့ အရွယ်အဖြစ် ပြင်ပေးတယ်။ ကျရင် 0။

## Example

```c
RECT rc;
GetClientRect(hwnd, &rc);
DrawTextW(hdc, L"အလယ်မှာ ရှိတယ်", -1, &rc,
          DT_CENTER | DT_VCENTER | DT_SINGLELINE);
```
