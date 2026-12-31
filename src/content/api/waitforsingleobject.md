---
name: WaitForSingleObject
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object တစ်ခု "အဆင်သင့်" (signaled) ဖြစ်တဲ့ထိ စောင့်တာ။ Process ဆိုရင်
  သေတဲ့ထိ၊ thread ဆိုရင် ပြီးတဲ့ထိ၊ event ဆိုရင် SetEvent လုပ်တဲ့ထိ စောင့်တယ်။
why_use: >-
  Child process ပြီးတဲ့ထိ စောင့်ဖို့၊ thread အလုပ်ပြီးတဲ့ထိ စောင့်ဖို့၊
  mutex/event နဲ့ synchronization လုပ်ဖို့ — Windows မှာ အသုံးအများဆုံး စောင့်တဲ့ API ပဲ။
related: [WaitForMultipleObjects, CreateProcessW, CreateThread, GetExitCodeProcess]
pitfalls:
  - "INFINITE ပေးပြီး စောင့်ရင် ဟိုဘက်က ဘယ်တော့မှ မပြီးရင် ကိုယ့် program ပါ တွဲပြီး hung ဖြစ်မယ်။ Timeout ပေးတာ ပိုစိတ်ချရတယ်။"
  - "UI thread မှာ INFINITE စောင့်ရင် window က freeze ဖြစ်မယ်။"
  - "Mutex ကို စောင့်ပြီး ရသွားရင် ကိုယ်ပိုင်သွားပြီ — ReleaseMutex နဲ့ ပြန်လွှတ်ဖို့ မမေ့နဲ့။"
keywords: [wait, စောင့်, signaled, synchronization, timeout]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WaitForSingleObject(
  HANDLE hHandle,
  DWORD  dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | စောင့်မယ့် ပစ္စည်းရဲ့ handle — process, thread, event, mutex, semaphore စသဖြင့် |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး စောင့်မယ့် အချိန် (ms)။ `INFINITE` ဆိုရင် မပြီးမချင်း၊ `0` ဆိုရင် ချက်ချင်းစစ်ပြီး ပြန် |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/api/waitforsingleobject/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hHandle`** — mutex ရဲ့ handle။ ရတဲ့နေရာ: CreateMutexW / OpenMutexW။ လိုတဲ့အခွင့်: SYNCHRONIZE ပါမှ စောင့်လို့ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

| Value | Meaning |
|---|---|
| `WAIT_OBJECT_0` (0) | Signaled ဖြစ်ပြီ — စောင့်တာ ပြီးပြီ |
| `WAIT_TIMEOUT` (258) | အချိန်ကုန်သွားတယ်၊ မပြီးသေးဘူး |
| `WAIT_ABANDONED` (128) | Mutex ပိုင်ရှင် thread က မလွှတ်ဘဲ သေသွားတယ် |
| `WAIT_FAILED` | ကျတယ်၊ GetLastError() စစ် |

## Example

```c
DWORD r = WaitForSingleObject(pi.hProcess, 5000);
if (r == WAIT_TIMEOUT) {
    printf("5 စက္ကန့်အတွင်း မပြီးဘူး\n");
}
```
