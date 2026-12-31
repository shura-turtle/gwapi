---
name: SetEvent
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Event အလံကို ထောင်လိုက်တာ (signaled ဖြစ်အောင် လုပ်တာ)။
  အဲဒီ event ကို စောင့်နေတဲ့ thread တွေ နိုးလာပြီး ဆက်လုပ်နိုင်တယ်။
why_use: >-
  "အလုပ်ပြီးပြီ"၊ "data အဆင်သင့်ဖြစ်ပြီ"၊ "ရပ်တော့" စတဲ့ အချက်ပြမှုတွေ
  thread အချင်းချင်း (ဒါမှမဟုတ် process အချင်းချင်း) ပို့ဖို့ သုံးတယ်။
related: [CreateEventW, ResetEvent, WaitForSingleObject]
pitfalls:
  - "Auto-reset event ဆိုရင် စောင့်သူ တစ်ယောက်ပဲ လွတ်ပြီး အလံက သူ့ဘာသာ ပြန်ကျတယ်။ အကုန်လုံး လွတ်စေချင်ရင် manual-reset event သုံးရတယ်။"
  - "စောင့်နေသူ ဘယ်သူမှ မရှိသေးချိန် SetEvent လုပ်ထားရင် manual-reset က အလံထောင်ထားဆဲဖြစ်လို့ နောက်မှ စောင့်တဲ့သူ တန်းလွတ်တယ်။"
keywords: [event, set, signal, synchronization, အချက်ပြ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetEvent(
  HANDLE hEvent
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEvent | <span class="sal sal-in">[in]</span> | HANDLE | Signaled လုပ်မယ့် event ရဲ့ handle |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| Name | Hex | Meaning |
|---|---|---|
| `EVENT_MODIFY_STATE` | `0x0002` | SetEvent/ResetEvent အတွက် |
| `MUTEX_MODIFY_STATE` | `0x0001` | ReleaseMutex အတွက် |
| `SEMAPHORE_MODIFY_STATE` | `0x0002` | ReleaseSemaphore အတွက် |
| `SYNCHRONIZE` | `0x00100000` | စောင့်ဖို့ |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hEvent`** — event ရဲ့ handle။ ရတဲ့နေရာ: CreateEventW / OpenEventW။ လိုတဲ့အခွင့်: EVENT_MODIFY_STATE ပါမှ SetEvent/ResetEvent လုပ်လို့ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် non-zero၊ ကျရင် `FALSE` (GetLastError() စစ်)။ Handle မှားရင် `ERROR_INVALID_HANDLE` (6) ရတတ်တယ်။

## Example

```c
/* worker thread ထဲမှာ */
do_work();
SetEvent(hDone);        /* "ပြီးပြီ" လို့ အချက်ပြ */
```
