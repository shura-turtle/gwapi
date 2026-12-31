---
name: SetConsoleTextAttribute
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  နောက်ရေးမယ့် စာသားရဲ့ အရောင် (စာလုံး + နောက်ခံ) ကို သတ်မှတ်တယ်။
  အရောင် ၁၆ ရောင်ပဲ ရတဲ့ နည်းဟောင်းပါ။
why_use: >-
  Error ကို အနီ၊ success ကို အစိမ်း ပြတာမျိုး ရိုးရိုးရှင်းရှင်း အရောင်လိုရင် သုံးတယ်။ အရောင်အများကြီးလိုရင် ANSI/VT sequence က ပိုကောင်းတယ်။
related: [GetConsoleScreenBufferInfo, SetConsoleMode, WriteConsoleW]
pitfalls:
  - "ရေးပြီးသား စာသား အရောင် မပြောင်းဘူး — နောက်ရေးမယ့်ဟာပဲ ပြောင်းတယ်။"
  - "အရောင် ပြန်မထားရင် shell prompt ပါ အရောင်ပြောင်းကျန်တယ် — GetConsoleScreenBufferInfo နဲ့ အဟောင်းသိမ်းပြီး ပြန်ထား။"
keywords: [console, အရောင်, text attribute]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleTextAttribute(
  HANDLE hConsoleOutput,
  WORD   wAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| wAttributes | <span class="sal sal-in">[in]</span> | WORD | အရောင် flag တွေ (`|` နဲ့ တွဲ) |

## Values

**[wAttributes Values →](/gwapi/api/setconsoletextattribute/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `WORD` | 16-bit အပေါင်းကိန်း (0 – 65,535) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
SetConsoleTextAttribute(hOut, FOREGROUND_RED | FOREGROUND_INTENSITY);
WriteConsoleW(hOut, L"ERROR\n", 6, NULL, NULL);
SetConsoleTextAttribute(hOut, 0x07);  /* back to default gray */
```
