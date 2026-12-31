---
name: DestroyMenu
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Menu တစ်ခုနဲ့ သူ့ sub-menu တွေကို ဖျက်ပစ်တာ။
why_use: >-
  Popup menu ပြပြီးတိုင်း ဖျက်ရတယ်။ <b>မဖျက်ရင် menu handle တွေ စုပုံပြီး resource ကုန်လာမယ်။</b>
related: [CreateMenu, CreatePopupMenu, TrackPopupMenu]
pitfalls:
  - "Window မှာ တပ်ထားတဲ့ menu ကို ကိုယ်တိုင် မဖျက်နဲ့ — window ပိတ်ရင် Windows က ဖျက်ပေးတယ်။ တပ်ထားတာကို ဖျက်မိရင် window က menu ပျောက်သွားမယ်။"
keywords: [menu ဖျက်, menu ပိတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL DestroyMenu(
  HMENU hMenu
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | ဖျက်မယ့် menu |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_DESTROY` | `0x0002` | Window ပိတ်ခါနီး ရမယ့် message |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hMenu`** — menu ရဲ့ handle။ ရတဲ့နေရာ: CreateMenu / CreatePopupMenu / LoadMenuW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMENU` | Menu ရဲ့ handle |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
TrackPopupMenu(pop, TPM_RIGHTBUTTON, x, y, 0, hwnd, NULL);
DestroyMenu(pop);
```
