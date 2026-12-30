---
name: ResetEvent
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Event အလံကို ပြန်ချလိုက်တာ (non-signaled ဖြစ်အောင် လုပ်တာ)။
  နောက်တစ်ခါ SetEvent မလုပ်မချင်း စောင့်တဲ့သူတွေ ရပ်နေမယ်။
why_use: >-
  Manual-reset event ကို နောက်တစ်ကြိမ် ပြန်သုံးချင်တဲ့အခါ သုံးတယ်။
  ဥပမာ အလုပ်တစ်ခု ပြီးလို့ အလံထောင်ထားပြီးရင် နောက်အလုပ်အတွက်
  အလံကို ပြန်ချထားရတယ်။
related: [CreateEventW, SetEvent, WaitForSingleObject]
pitfalls:
  - "Auto-reset event မှာ ResetEvent သိပ်မလိုဘူး — တစ်ယောက်လွတ်ပြီးတာနဲ့ အလံက သူ့ဘာသာ ကျပြီးသား။"
  - "Reset လုပ်ချိန်နဲ့ စောင့်သူ နိုးချိန် တိုက်နေရင် race condition ဖြစ်နိုင်တယ်။ ဘယ်သူက reset လုပ်မလဲ သေချာသတ်မှတ်ထားရတယ်။"
keywords: [event, reset, signal, synchronization, manual reset]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ResetEvent(
  HANDLE hEvent
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hEvent | HANDLE | Non-signaled လုပ်မယ့် event ရဲ့ လက်မှတ်နံပါတ် (handle) |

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

- **`hEvent`** — event ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateEventW / OpenEventW။ လိုတဲ့အခွင့်: EVENT_MODIFY_STATE ပါမှ SetEvent/ResetEvent လုပ်လို့ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် non-zero၊ ကျရင် `FALSE` (GetLastError() စစ်)။

## Example

```c
ResetEvent(hDone);                  /* အလံပြန်ချ */
start_worker();
/* worker က ပြီးရင် SetEvent(hDone) လုပ်မယ် */
WaitForSingleObject(hDone, INFINITE);
```
