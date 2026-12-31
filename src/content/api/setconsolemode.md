---
name: SetConsoleMode
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console input/output ရဲ့ mode flag တွေကို သတ်မှတ်တယ် —
  ANSI အရောင် ဖွင့်တာ၊ echo ပိတ်တာ (password ရိုက်တဲ့အခါ) စတာတွေ။
why_use: >-
  အသုံးအများဆုံးက ENABLE_VIRTUAL_TERMINAL_PROCESSING ဖွင့်ပြီး ANSI escape နဲ့ အရောင်ထုတ်တာ၊ password အတွက် ENABLE_ECHO_INPUT ပိတ်တာပါ။
related: [GetConsoleMode, GetStdHandle, ReadConsoleW, WriteConsoleW]
pitfalls:
  - "Flag အသစ်ချည်း ပေးလိုက်ရင် အဟောင်းတွေ အကုန် ပျောက်တယ် — GetConsoleMode နဲ့ ဖတ်၊ | နဲ့ တွဲ၊ ပြန်ရေး (read-modify-write) လုပ်ရတယ်။"
  - "Program ပြီးရင် mode အဟောင်း ပြန်ထားခဲ့ — မထားရင် shell ရဲ့ console အပြုအမူ ပျက်ကျန်တယ်။"
  - "Password အတွက် echo ပိတ်ရင် LINE_INPUT တော့ ထားရတယ်၊ မဟုတ်ရင် တစ်လုံးချင်း ပြန်လာမယ်။"
keywords: [console, mode, ansi, echo ပိတ်, password, အရောင်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleMode(
  HANDLE hConsoleHandle,
  DWORD  dwMode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleHandle | <span class="sal sal-in">[in]</span> | HANDLE | Console input ဒါမှမဟုတ် output handle |
| dwMode | <span class="sal sal-in">[in]</span> | DWORD | Mode flag အသစ်တွေ (`|` နဲ့ တွဲ) |

## Values

**[dwMode (input/output) Values →](/gwapi/api/setconsolemode/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hIn = GetStdHandle(STD_INPUT_HANDLE);
DWORD mode;
GetConsoleMode(hIn, &mode);
SetConsoleMode(hIn, mode & ~ENABLE_ECHO_INPUT); /* hide password */
/* ... ReadConsoleW ... */
SetConsoleMode(hIn, mode);  /* restore */
```
