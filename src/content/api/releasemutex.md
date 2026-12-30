---
name: ReleaseMutex
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ်ပိုင်ထားတဲ့ mutex သော့ကို ပြန်လွှတ်ပေးတာ။ လွှတ်လိုက်တာနဲ့
  စောင့်နေတဲ့ နောက် thread တစ်ခု သော့ရပြီး ဆက်လုပ်နိုင်တယ်။
why_use: >-
  Mutex ယူပြီး shared data ကိုင်တွယ်ပြီးတိုင်း လွှတ်ပေးရတယ်။
  မလွှတ်ရင် ကျန်တဲ့သူတွေ အကုန် ထာဝရ စောင့်နေရမယ်။
related: [CreateMutexW, OpenMutexW, WaitForSingleObject]
pitfalls:
  - "ကိုယ်မပိုင်တဲ့ mutex ကို လွှတ်ဖို့ ကြိုးစားရင် FALSE ပြန်ပြီး ERROR_NOT_OWNER (288) ရတယ်။ ပိုင်ရှင် thread ကိုယ်တိုင်ပဲ လွှတ်လို့ရတယ်။"
  - "တစ်ခါ ယူထားရင် တစ်ခါ လွှတ်ရတယ်။ Recursion လိုမျိုး နှစ်ခါ ယူထားရင် နှစ်ခါ လွှတ်မှ တကယ်လွတ်တယ်။"
keywords: [mutex, release, unlock, synchronization, လွှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReleaseMutex(
  HANDLE hMutex
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hMutex | HANDLE | ကိုယ်ပိုင်ထားတဲ့ mutex ရဲ့ လက်မှတ်နံပါတ် (handle) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EVENT_MODIFY_STATE` | `0x0002` | SetEvent/ResetEvent အတွက် |
| `MUTEX_MODIFY_STATE` | `0x0001` | ReleaseMutex အတွက် |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | ReleaseSemaphore အတွက် |
| `SYNCHRONIZE` | `0x00100000` | စောင့်ဖို့ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hMutex`** — mutex ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateMutexW / OpenMutexW။ လိုတဲ့အခွင့်: SYNCHRONIZE ပါမှ စောင့်လို့ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် non-zero၊ ကျရင် `FALSE` (GetLastError() စစ်)။ အများဆုံးကျတဲ့ အကြောင်းက ကိုယ်မပိုင်တဲ့ mutex ကို လွှတ်ဖို့ ကြိုးစားတာ — `ERROR_NOT_OWNER` (288)။

## Example

```c
WaitForSingleObject(hMutex, INFINITE);
/* ... shared data ကို ကိုင်တွယ် ... */
ReleaseMutex(hMutex);
```
