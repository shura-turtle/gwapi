---
name: SetForegroundWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုကို အရှေ့ဆုံးကို ဆွဲတင်ပြီး keyboard focus ပေးဖို့ ကြိုးစားတာ။
why_use: >-
  ကိုယ့် program ကို user ရှေ့ ပြန်ပေါ်လာစေချင်ရင် သုံးတယ်။ ဒါပေမယ့် <b>Windows က ဒါကို တင်းတင်းကျပ်ကျပ် ကန့်သတ်ထားတယ်</b> — program တွေက user ကို အနှောင့်အယှက် မပေးအောင်လို့။
related: [GetForegroundWindow, ShowWindow, FindWindowW]
pitfalls:
  - "ကျဖို့ အရမ်းများတယ်။ User က တခြား program သုံးနေရင် Windows က ခွင့်မပြုဘဲ taskbar ခလုတ်ပဲ မှိတ်တုတ်မှိတ်တုတ် လုပ်ပေးတတ်တယ်။ Return ကို အမြဲစစ်။"
keywords: [set foreground, window ရှေ့တင်, focus ပေး]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetForegroundWindow(
  HWND hWnd
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | အရှေ့တင်မယ့် window |






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ Windows က ခွင့်မပြုရင် 0။

## Example

```c
if (!SetForegroundWindow(hwnd)) {
    /* Windows က မပေးဘူး - taskbar ပဲ လင်းနေလိမ့်မယ် */
}
```
