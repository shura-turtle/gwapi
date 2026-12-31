---
name: ReadConsoleW
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console ကနေ user ရိုက်ထည့်တဲ့ Unicode စာသားကို ဖတ်တယ်။
  ပုံမှန် line mode မှာ Enter နှိပ်မှ ပြန်လာတယ်။
why_use: >-
  Code page မပျက်ဘဲ မြန်မာ/Unicode input ဖတ်ချင်ရင် သုံးတယ်။ scanf/gets က code page ပေါ် မူတည်တယ်။
related: [WriteConsoleW, GetStdHandle, ReadFile, SetConsoleMode]
pitfalls:
  - "Line mode မှာ ပြန်လာတဲ့ စာသားထဲ \r\n ပါလာတယ် — ကိုယ်တိုင် ဖြတ်ထုတ်ရတယ်။"
  - "Input redirect လုပ်ထားရင် (ဖိုင်/pipe က လာရင်) ကျတယ် — ReadFile သုံးရတယ်။"
  - "Buffer အရွယ်က စာလုံးအရေအတွက်၊ byte မဟုတ်ဘူး။"
keywords: [console, စာဖတ်, unicode input, keyboard]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReadConsoleW(
  HANDLE                        hConsoleInput,
  LPVOID                        lpBuffer,
  DWORD                         nNumberOfCharsToRead,
  LPDWORD                       lpNumberOfCharsRead,
  PCONSOLE_READCONSOLE_CONTROL   pInputControl
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleInput | <span class="sal sal-in">[in]</span> | HANDLE | Console input handle — ပုံမှန် `GetStdHandle(STD_INPUT_HANDLE)` |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | ဖတ်ထားတဲ့ စာသား ထည့်ပေးမယ့် buffer |
| nNumberOfCharsToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (စာလုံးအရေအတွက်နဲ့) |
| lpNumberOfCharsRead | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ဖတ်လိုက်တဲ့ စာလုံးအရေအတွက် (\r\n ပါ) |
| pInputControl | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCONSOLE_READCONSOLE_CONTROL | အထူးသတ်မှတ်ချက်။ ပုံမှန် `NULL` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘယ် data အမျိုးအစားကိုမဆို ညွှန်နိုင်တဲ့ pointer။ အမျိုးအစားကို API ကိုယ်တိုင် သိထားတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |
| `PCONSOLE_READCONSOLE_CONTROL` | ReadConsole အတွက် အထူးသတ်မှတ်ချက် struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို NULL ပဲ |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
WCHAR buf[256];
DWORD read;
ReadConsoleW(GetStdHandle(STD_INPUT_HANDLE),
             buf, 255, &read, NULL);
buf[read] = L'\0';  /* strip \r\n yourself */
```
