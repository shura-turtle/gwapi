---
name: InvalidateRect
dll: user32.dll
header: winuser.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ နေရာတစ်ခုကို 'ပြန်ဆွဲဖို့ လိုတယ်' လို့ အမှတ်အသား ပေးတာ — Windows က နောက် WM_PAINT ပို့ပေးမယ်။
why_use: >-
  Data ပြောင်းသွားရင် တိုက်ရိုက် မဆွဲဘဲ ဒါနဲ့ အသိပေးတာ ပုံမှန် လမ်းကြောင်း — <b>WM_PAINT ထဲမှာ တစ်နေရာတည်း ဆွဲတဲ့ code ရှိတော့ မရှုပ်ဘူး</b>။ ချက်ချင်း ဆွဲစေချင်ရင် UpdateWindow တွဲခေါ်။
related: [BeginPaint, GetClientRect, UpdateWindow]
pitfalls:
  - "lprc NULL ဆို window တစ်ခုလုံး ပြန်ဆွဲ။"
  - "bErase TRUE ဆို နောက်ခံ အရင် ရှင်းတယ် — flicker ဖြစ်တတ်လို့ double-buffer ဆိုရင် FALSE ထား။"
  - "ဒါက ချက်ချင်း မဆွဲဘူး — message queue ထဲ WM_PAINT ထည့်ပေးရုံပဲ။"
keywords: [invalidate, ပြန်ဆွဲခိုင်း, repaint, refresh window]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL InvalidateRect(
  HWND       hWnd,
  const RECT *lpRect,
  BOOL       bErase
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | window |
| lpRect | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | const RECT* | ပြန်ဆွဲမယ့် ကွက် (client ကိုဩဒိနိတ်) — NULL ဆို တစ်ခုလုံး |
| bErase | <span class="sal sal-in">[in]</span> | BOOL | နောက်ခံ ရှင်းမလား |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window လက်မှတ်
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
/* data ပြောင်းပြီ — ပြန်ဆွဲခိုင်း */
InvalidateRect(hwnd, NULL, FALSE);
/* ချက်ချင်း လိုရင်: UpdateWindow(hwnd); */
```
