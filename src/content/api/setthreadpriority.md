---
name: SetThreadPriority
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခုရဲ့ priority အဆင့် သတ်မှတ်တာ။ Priority မြင့်တဲ့ thread ကို
  CPU အချိန် ပိုပေးတယ်။
why_use: >-
  အရေးကြီးတဲ့ အလုပ် (audio, UI) ကို ဦးစားပေးဖို့၊ နောက်ကွယ် အလုပ်ကို
  လျှော့ပေးဖို့ သုံးတယ်။
related: [GetCurrentThread, CreateThread]
pitfalls:
  - "Priority အမြင့်ဆုံးထားတိုင်း မကောင်းဘူး — တခြား thread တွေ CPU မရဘဲ ငတ်သွားနိုင်တယ် (starvation)။"
  - "Thread priority က process priority class နဲ့ ပေါင်းပြီး အဆုံးအဖြတ်ပေးတယ်။"
keywords: [priority, thread priority, cpu]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadPriority(
  HANDLE hThread,
  int    nPriority
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | thread ရဲ့ handle။ `THREAD_SET_INFORMATION` access လိုတယ် |
| nPriority | <span class="sal sal-in">[in]</span> | int | `THREAD_PRIORITY_LOWEST` (-2) ကနေ `THREAD_PRIORITY_TIME_CRITICAL` (15) ထိ။ ပုံမှန် `THREAD_PRIORITY_NORMAL` (0) |

## Values

**[nPriority Values →](/gwapi/api/setthreadpriority/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_SET_INFORMATION` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
SetThreadPriority(GetCurrentThread(), THREAD_PRIORITY_ABOVE_NORMAL);
```
