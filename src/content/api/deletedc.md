---
name: DeleteDC
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  CreateCompatibleDC / CreateDC နဲ့ ကိုယ်ဆောက်ထားတဲ့ DC ကို ဖျက်တာ။
why_use: >-
  Memory DC ဆောက်တိုင်း ဒါနဲ့ ပိတ်ရတယ် — <b>မပိတ်ရင် GDI handle leak ဖြစ်ပြီး bitmap တွေပါ တွဲပါကုန်မယ်</b>။ GetDC က ရတာကိုတော့ ReleaseDC နဲ့ ပြန်အပ်ရတယ်၊ ဒါနဲ့ မဖျက်ရဘူး။
related: [CreateCompatibleDC, ReleaseDC, BeginPaint]
pitfalls:
  - "GetDC/BeginPaint က DC ကို DeleteDC လုပ်ရင် မရဘူး — ReleaseDC/EndPaint သုံး။"
  - "DC ထဲ select လုပ်ထားတဲ့ ကိုယ့် bitmap/pen တွေကို အရင် ထုတ်ပြီး သီးခြား DeleteObject လုပ်ရတယ် — DeleteDC က သူတို့ကို မဖျက်ပေးဘူး။"
keywords: [delete dc, memory dc ပိတ်, dc ဖျက်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteDC(
  HDC hdc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ဖျက်မယ့် DC — ကိုယ်ဆောက်ထားတာပဲ ဖြစ်ရမယ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hdc`** — ဖျက်မယ့် device context လက်မှတ်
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

အောင်မြင်ရင် nonzero၊ ကျရင် 0။

## Example

```c
HDC mem = CreateCompatibleDC(hdc);
/* ... သုံး ... */
DeleteDC(mem);
```
