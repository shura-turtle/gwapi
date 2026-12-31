---
name: WaitForMultipleObjects
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object အများကြီးကို တစ်ပြိုင်တည်း စောင့်တာ။ "အကုန်ပြီးမှ" လား
  "တစ်ခုပြီးရင် ရပြီ" လား ရွေးလို့ရတယ်။
why_use: >-
  Thread အများကြီး ပြီးတဲ့ထိ စောင့်ဖို့၊ process တစ်ခုခု သေတာကို
  စောင့်ဖို့ သုံးတယ်။ တစ်ခုချင်း လိုက်စောင့်တာထက် ပိုမှန်တယ်။
related: [WaitForSingleObject, CreateThread]
pitfalls:
  - "Handle အများဆုံး 64 ခု (MAXIMUM_WAIT_OBJECTS) ပဲ ပေးလို့ရတယ်။ ပိုများရင် ခွဲစောင့်ရတယ်။"
  - "bWaitAll FALSE ဆိုရင် ဘယ်ဟာပြီးလဲ ဆိုတာ return တန်ဖိုးက ပြောတယ် — WAIT_OBJECT_0 + index။"
keywords: [wait multiple, စောင့်, thread အများကြီး]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WaitForMultipleObjects(
  DWORD        nCount,
  const HANDLE *lpHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | handle ဘယ်နှခု စောင့်မလဲ (အများဆုံး 64) |
| lpHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | စောင့်မယ့် handle တွေ စုထားတဲ့ array |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = အကုန် signaled ဖြစ်မှ ပြန်။ `FALSE` = တစ်ခုဖြစ်ရင် ပြန် |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Timeout (ms)။ `INFINITE` လည်း ရတယ် |

## Values

**[Return value, Parameter Values →](/gwapi/api/waitformultipleobjects/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`nCount`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

`bWaitAll FALSE` ဆိုရင် `WAIT_OBJECT_0 + index` ပြန်တယ် — ဘယ် handle ပြီးလဲ သိရတယ်။ `WAIT_TIMEOUT` ဆိုရင် အချိန်ကုန်။ `WAIT_FAILED` ဆိုရင် ကျတယ်။

## Example

```c
HANDLE hs[2] = { thread1, thread2 };
/* နှစ်ခုလုံး ပြီးတဲ့ထိ စောင့် */
WaitForMultipleObjects(2, hs, TRUE, INFINITE);
```
