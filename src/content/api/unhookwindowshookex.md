---
name: UnhookWindowsHookEx
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  တပ်ထားတဲ့ hook ကို ပြန်ဖြုတ်တာ။ Program ပိတ်ခါနီး မဖြစ်မနေ ဖြုတ်ရတယ်။
why_use: >-
  Hook က system တစ်ခုလုံးကို ထိတယ်။ <b>မဖြုတ်ဘဲ program ပိတ်သွားရင်</b> Windows က ရှင်းပေးပေမယ့် ကိုယ်တိုင် ဖြုတ်တာ အလေ့အကျင့်ကောင်းပဲ။
related: [SetWindowsHookExW, CallNextHookEx]
pitfalls:
  - "Low-level hook (`WH_KEYBOARD_LL`) က message loop run နေမှ အလုပ်လုပ်တယ်။ Loop ရပ်သွားရင် hook လည်း ရပ်တယ်။"
keywords: [unhook, hook ဖြုတ်, hook ရပ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnhookWindowsHookEx(
  HHOOK hhk
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hhk | HHOOK | SetWindowsHookExW က ပြန်ရတဲ့ hook လက်မှတ်နံပါတ် (handle) |

## တန်ဖိုးများ

**[idHook (WH_*), Callback ရဲ့ nCode တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/unhookwindowshookex/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hhk`** — window ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
UnhookWindowsHookEx(hook);
hook = NULL;
```
