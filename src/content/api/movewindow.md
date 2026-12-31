---
name: MoveWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ကို နေရာရွှေ့ပြီး အရွယ်အစား ပြောင်းတာ။ SetWindowPos ရဲ့ ရိုးရှင်းတဲ့ ပုံစံပဲ။
why_use: >-
  နေရာနဲ့ အရွယ်ပဲ ပြောင်းချင်ရင် flag တွေ စဉ်းစားစရာမလိုဘူး။ <b>Child control တွေ resize လုပ်တဲ့အခါ</b> အသုံးအများဆုံးပဲ။
related: [SetWindowPos, ShowWindow, GetWindowRect]
pitfalls:
  - "X/Y က မိဘ window ရဲ့ client area ကို အခြေခံတယ် — top-level window ဆိုရင် screen ကို အခြေခံတယ်။"
  - "`bRepaint` ကို `FALSE` ထားရင် ပုံဟောင်းတွေ ကျန်နေတတ်တယ်။"
keywords: [window ရွှေ့, resize, နေရာပြောင်း, အရွယ်ပြောင်း]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL MoveWindow(
  HWND hWnd,
  int  X,
  int  Y,
  int  nWidth,
  int  nHeight,
  BOOL bRepaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ရွှေ့မယ့် window |
| X / Y | <span class="sal sal-in">[in]</span> | int | နေရာအသစ် (ဘယ်ဘက် အပေါ်ထောင့်) |
| nWidth / nHeight | <span class="sal sal-in">[in]</span> | int | အကျယ် / အမြင့် အသစ် (pixel) |
| bRepaint | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆို ပြန်ဆွဲပေး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_MOVE` | `0x0003` | ရွှေ့ပြီးရင် ရမယ့် message |
| `WM_SIZE` | `0x0005` | အရွယ်ပြောင်းရင် ရမယ့် message |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
MoveWindow(hwnd, 100, 100, 800, 600, TRUE);
```
