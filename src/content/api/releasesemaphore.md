---
name: ReleaseSemaphore
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Semaphore ရဲ့ count ကို တိုးပေးတာ။ Count တိုးသွားရင် စောင့်နေတဲ့
  thread တွေ အဲဒီအရေအတွက်အတိုင်း နိုးပြီး ဆက်လုပ်နိုင်တယ်။
why_use: >-
  အလုပ်ပြီးလို့ နေရာပြန်ပေးတဲ့အခါ၊ ဒါမှမဟုတ် producer က data
  အသစ်ထည့်ပြီးလို့ consumer ကို "ယူလို့ရပြီ" လို့ ပြောတဲ့အခါ သုံးတယ်။
related: [CreateSemaphoreW, WaitForSingleObject]
pitfalls:
  - "Count က maximum ထက် ကျော်သွားအောင် တိုးရင် FALSE ပြန်ပြီး ERROR_TOO_MANY_POSTS (298) ရတယ်၊ count လည်း မပြောင်းဘူး။"
  - "Mutex လို ပိုင်ရှင်မရှိဘူး — ဘယ် thread ကမဆို release လုပ်လို့ရတယ်။ ဒါကြောင့် နှစ်ခါ release မိရင် count ပိုသွားပြီး ကန့်သတ်ချက် ပျက်မယ်။"
keywords: [semaphore, release, count, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReleaseSemaphore(
  HANDLE hSemaphore,
  LONG   lReleaseCount,
  LPLONG lpPreviousCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSemaphore | <span class="sal sal-in">[in]</span> | HANDLE | Semaphore ရဲ့ handle |
| lReleaseCount | <span class="sal sal-in">[in]</span> | LONG | Count ဘယ်လောက် တိုးမလဲ။ 0 ထက် များရမယ်၊ ပုံမှန် `1` |
| lpPreviousCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPLONG | မတိုးခင် count အဟောင်းကို ပြန်ပေးမယ့် နေရာ။ မလိုရင် `NULL` |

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

- **`hSemaphore`** — semaphore ရဲ့ handle။ ရတဲ့နေရာ: CreateSemaphoreW။ လိုတဲ့အခွင့်: SEMAPHORE_MODIFY_STATE ပါမှ Release လုပ်လို့ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LONG` | 32-bit ကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် non-zero၊ ကျရင် `FALSE` (GetLastError() စစ်)။ Count က maximum ကျော်သွားမယ်ဆိုရင် `ERROR_TOO_MANY_POSTS` (298)။

## Example

```c
/* producer thread: data တစ်ခု ထည့်ပြီးပြီ */
queue_push(item);
ReleaseSemaphore(hItems, 1, NULL);  /* consumer တစ်ယောက် နိုးမယ် */
```
