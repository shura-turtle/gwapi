---
name: TerminateThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခုကို အပြင်ကနေ အတင်းသတ်တာ။ Thread က cleanup
  ဘာမှ မလုပ်ရဘူး — lock ကိုင်ထားရင် lock က ပိတ်လျက်သား ကျန်ခဲ့မယ်။
why_use: >-
  တကယ် မသုံးသင့်တဲ့ API လို့ Microsoft ကိုယ်တိုင် ပြောထားတယ်။
  Hung ဖြစ်နေတဲ့ thread ကို နောက်ဆုံးနည်းအနေနဲ့ပဲ သုံးကြ။
related: [TerminateProcess, ExitThread, CreateThread]
pitfalls:
  - "Thread က critical section / mutex ကိုင်ထားတုန်း သတ်လိုက်ရင် အဲဒီ lock က ဘယ်တော့မှ မပွင့်တော့ဘဲ program တစ်ခုလုံး deadlock ဖြစ်နိုင်တယ်။"
  - "မှန်တဲ့နည်းက thread ကို 'ရပ်တော့' လို့ အချက်ပြပြီး (event/flag) သူ့ဘာသာ return ပြန်ခိုင်းတာ။"
keywords: [terminate thread, thread သတ်, အတင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateThread(
  HANDLE hThread,
  DWORD  dwExitCode
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hThread | HANDLE | သတ်မယ့် thread ရဲ့ လက်မှတ်နံပါတ် (handle)။ `THREAD_TERMINATE` access လိုတယ် |
| dwExitCode | DWORD | Exit code အနေနဲ့ မှတ်မယ့် နံပါတ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_TERMINATE` | `0x0001` | OpenThread မှာ တောင်းထားရမယ့် access |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_TERMINATE` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* နောက်ဆုံးနည်းအဖြစ်ပဲ */
TerminateThread(t, 1);
WaitForSingleObject(t, INFINITE);
CloseHandle(t);
```
