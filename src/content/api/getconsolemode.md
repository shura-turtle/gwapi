---
name: GetConsoleMode
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console input/output handle ရဲ့ လက်ရှိ mode flag တွေကို ဖတ်တယ်။
  Mode က console အပြုအမူ (echo, line mode, ANSI အရောင်) ကို ထိန်းတယ်။
why_use: >-
  SetConsoleMode နဲ့ မပြောင်းခင် အဟောင်းကို သိမ်းထားပြီး ပြီးရင် ပြန်ထားဖို့ အရင်ဖတ်ရတယ်။
related: [SetConsoleMode, GetStdHandle, WriteConsoleW]
pitfalls:
  - "Input handle နဲ့ output handle ရဲ့ flag တွေ မတူဘူး — ဘယ် handle လဲပေါ် မူတည်ပြီး အဓိပ္ပာယ် ကွဲတယ်။"
  - "Handle က console မဟုတ်ရင် (redirect လုပ်ထားရင်) ကျတယ် — ERROR_INVALID_HANDLE (6)။"
keywords: [console, mode, flag, ansi, အရောင်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetConsoleMode(
  HANDLE  hConsoleHandle,
  LPDWORD lpMode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleHandle | <span class="sal sal-in">[in]</span> | HANDLE | Console input ဒါမှမဟုတ် output handle |
| lpMode | <span class="sal sal-out">[out]</span> | LPDWORD | Mode flag တွေ ထည့်ပေးမယ့် DWORD လိပ်စာ |

## Values

**[lpMode (input/output) Values →](/gwapi/api/getconsolemode/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
DWORD mode;
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
if (GetConsoleMode(hOut, &mode))
    SetConsoleMode(hOut, mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING);
```
