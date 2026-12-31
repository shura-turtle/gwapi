---
name: CreateSemaphoreW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Semaphore ဆိုတာ အရေအတွက်ရှိတဲ့ သော့မျိုး — mutex က တစ်ယောက်ပဲ
  ဝင်လို့ရပေမယ့် semaphore က သတ်မှတ်ထားတဲ့ အရေအတွက်အထိ
  တစ်ပြိုင်တည်း ဝင်လို့ရတယ်။ ဒီ API က အဲဒီ semaphore ကို ဖန်တီးတာ။
why_use: >-
  ဥပမာ connection ၅ ခုပဲ တစ်ပြိုင်တည်း ဖွင့်ခွင့်ပေးချင်တာ၊
  thread pool မှာ အလုပ်အရေအတွက် ကန့်သတ်ချင်တာ၊ producer-consumer
  ပုံစံမှာ buffer ပြည့်မပြည့် ထိန်းချင်တာတွေမှာ သုံးတယ်။
related: [ReleaseSemaphore, WaitForSingleObject, CreateMutexW]
pitfalls:
  - "Count က 0 ဖြစ်သွားရင် စောင့်တဲ့သူတွေ ရပ်နေမယ်။ ReleaseSemaphore နဲ့ count ပြန်တိုးပေးမှ နိုးမယ်။"
  - "lInitialCount က lMaximumCount ထက် များလို့ မရဘူး၊ များရင် API ကျတယ်။"
  - "နာမည်တူ semaphore ရှိပြီးသားဆိုရင် handle ပြန်ရပေမယ့် count အသစ် မသတ်မှတ်ဘူး၊ GetLastError() က ERROR_ALREADY_EXISTS (183) ပြတယ်။"
keywords: [semaphore, count, synchronization, limit, အရေအတွက်]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateSemaphoreW(
  LPSECURITY_ATTRIBUTES lpSemaphoreAttributes,
  LONG                  lInitialCount,
  LONG                  lMaximumCount,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSemaphoreAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security / inheritance သတ်မှတ်ချက်။ ပုံမှန် `NULL` |
| lInitialCount | <span class="sal sal-in">[in]</span> | LONG | စစချင်း count။ ဒီအရေအတွက်အထိ thread တွေ တန်းဝင်လို့ရတယ် |
| lMaximumCount | <span class="sal sal-in">[in]</span> | LONG | Count အများဆုံး တက်နိုင်တဲ့ အရေအတွက် (0 ထက် များရမယ်) |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Semaphore နာမည်။ Process အချင်းချင်း သုံးချင်ရင် နာမည်ပေး၊ မဟုတ်ရင် `NULL` |

## Values

**[Access rights, Create flag များ Values →](/gwapi/api/createsemaphorew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `LONG` | 32-bit ကိန်း |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL` (GetLastError() စစ်)။ Count က 0 ထက် များနေသရွေ့ signaled ဖြစ်နေလို့ WaitForSingleObject က တန်းလွတ်ပြီး count တစ်ခု လျော့သွားတယ်။ Count 0 ဆိုရင် စောင့်ရတယ်။

## Example

```c
/* connection ၅ ခုပဲ တစ်ပြိုင်တည်း ခွင့်ပြု */
HANDLE hSem = CreateSemaphoreW(NULL, 5, 5, NULL);
if (!hSem) { printf("fail: %lu\n", GetLastError()); return 1; }
WaitForSingleObject(hSem, INFINITE);  /* နေရာရတဲ့ထိ စောင့် */
/* ... connection သုံး ... */
ReleaseSemaphore(hSem, 1, NULL);      /* နေရာ ပြန်ပေး */
CloseHandle(hSem);
```
