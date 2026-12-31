---
name: WriteConsoleW
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Unicode စာသားကို console screen ပေါ် တိုက်ရိုက် ရေးထုတ်တယ်။
  WriteFile နဲ့ မတူတာက console တစ်ခုတည်းမှာပဲ အလုပ်လုပ်တယ်။
why_use: >-
  Code page ပြဿနာ မရှိဘဲ မြန်မာ/Unicode စာလုံး အမှန်အတိုင်း ထုတ်ချင်ရင် သုံးတယ်။ printf က code page ပေါ် မူတည်လို့ စာပျက်တတ်တယ်။
related: [ReadConsoleW, GetStdHandle, WriteFile, SetConsoleOutputCP]
pitfalls:
  - "Output က ဖိုင်/pipe ထဲ redirect လုပ်ထားရင် ကျတယ် (ERROR_INVALID_HANDLE 6) — အဲဒီအခါ WriteFile သုံးရတယ်။ GetFileType နဲ့ အရင်စစ်။"
  - "အရေအတွက်က စာလုံးအရေအတွက်၊ byte မဟုတ်ဘူး။"
keywords: [console, စာထုတ်, unicode, print]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WriteConsoleW(
  HANDLE       hConsoleOutput,
  const VOID*  lpBuffer,
  DWORD        nNumberOfCharsToWrite,
  LPDWORD      lpNumberOfCharsWritten,
  LPVOID       lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle — ပုံမှန် `GetStdHandle(STD_OUTPUT_HANDLE)` |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | ရေးမယ့် Unicode စာသား |
| nNumberOfCharsToWrite | <span class="sal sal-in">[in]</span> | DWORD | ရေးမယ့် စာလုံးအရေအတွက် (byte မဟုတ်) |
| lpNumberOfCharsWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | တကယ်ရေးလိုက်တဲ့ စာလုံးအရေအတွက် ပြန်ထည့်ပေးတယ်။ မလိုရင် NULL |
| lpReserved | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အမြဲ `NULL` ပေး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘယ် data အမျိုးအစားကိုမဆို ညွှန်နိုင်တဲ့ pointer။ အမျိုးအစားကို API ကိုယ်တိုင် သိထားတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။ Redirect လုပ်ထားရင် `ERROR_INVALID_HANDLE` (6)။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
const WCHAR* msg = L"\u1019\u1004\u103a\u1002\u101c\u102c\u1015\u102c\n";
DWORD written;
WriteConsoleW(hOut, msg, (DWORD)wcslen(msg), &written, NULL);
```
