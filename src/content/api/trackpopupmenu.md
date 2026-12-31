---
name: TrackPopupMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Popup menu ကို screen နေရာတစ်ခုမှာ ပြပြီး user ရွေးတာကို စောင့်တာ။ Right-click menu ရဲ့ အဓိက API ပဲ။
why_use: >-
  Context menu ပြဖို့ ဒါပဲ ရှိတယ်။ <b>`TPM_RETURNCMD` ထည့်ရင် ရွေးလိုက်တဲ့ ID ကို တန်းပြန်ရတယ်</b> — WM_COMMAND စောင့်စရာ မလိုဘူး။
related: [CreatePopupMenu, AppendMenuW, ClientToScreen]
pitfalls:
  - "မပြခင် SetForegroundWindow ခေါ်ထားမှ menu က အပြင်နှိပ်ရင် ပိတ်တယ် — မခေါ်ရင် ပိတ်မသွားဘဲ ကျန်နေတတ်တယ်။"
  - "နေရာက screen coordinate ဖြစ်ရတယ် — client နေရာရှိရင် ClientToScreen နဲ့ အရင် ပြောင်း။"
keywords: [popup menu ပြ, context menu ပြ, TPM_RETURNCMD]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL TrackPopupMenu(
  HMENU      hMenu,
  UINT       uFlags,
  int        x,
  int        y,
  int        nReserved,
  HWND       hWnd,
  const RECT* prcRect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | ပြမယ့် popup menu |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | နေရာချပုံနဲ့ အပြုအမူ။ `TPM_LEFTALIGN`၊ `TPM_RETURNCMD` စသဖြင့် |
| x / y | <span class="sal sal-in">[in]</span> | int | ပြမယ့် screen နေရာ |
| nReserved | <span class="sal sal-in">[in]</span> | int | အမြဲ 0 ပေး |
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ပိုင်ရှင် window — `WM_COMMAND` ဒီကို လာတယ် |
| prcRect | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPRECT | ဒီနေရာကို နှိပ်ရင် menu မပိတ်စေချင်တဲ့ ဧရိယာ။ ပုံမှန် `NULL` |

## Values

**[uFlags (TPM_*) Values →](/gwapi/api/trackpopupmenu/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hMenu`** — menu ရဲ့ handle။ ရတဲ့နေရာ: CreateMenu / CreatePopupMenu / LoadMenuW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMENU` | Menu ရဲ့ handle |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPRECT` | `RECT` struct (left, top, right, bottom) ရဲ့ လိပ်စာ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`TPM_RETURNCMD` ပါရင် ရွေးလိုက်တဲ့ ID (မရွေးဘဲ ပိတ်ရင် 0)။ မပါရင် အောင်မြင်ရင် သုညမဟုတ်တာ။

## Example

```c
SetForegroundWindow(hwnd);
int cmd = TrackPopupMenu(pop, TPM_RETURNCMD | TPM_RIGHTBUTTON,
                         x, y, 0, hwnd, NULL);
if (cmd == ID_COPY) { /* Copy ရွေးတယ် */ }
```
