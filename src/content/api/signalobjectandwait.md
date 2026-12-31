---
name: SignalObjectAndWait
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object တစ်ခုကို signal လုပ်ပြီး (ဥပမာ event ကို Set) နောက်တစ်ခုကို စောင့်တာကို တစ်ဆင့်တည်းနဲ့ atomic လုပ်တာ။
why_use: >-
  “ငါပြီးပြီ” လို့ အချက်ပြပြီး တစ်ဖက်ရဲ့ အဖြေကို စောင့်တဲ့ request/reply ပုံစံမှာ race condition မဖြစ်အောင် သုံးတယ်။
related: [WaitForSingleObject, WaitForMultipleObjects, SetEvent]
pitfalls:
  - "Signal လုပ်လို့ရတဲ့ object တွေပဲ ပထမနေရာမှာ ပေးရတယ် — event, mutex, semaphore စသဖြင့်။ Process handle ပေးလို့ မရဘူး။"
  - "INFINITE စောင့်ရင် တစ်ဖက်က မပြန်ရင် တွဲပြီး hung ဖြစ်မယ်။"
keywords: [signal and wait, atomic, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD SignalObjectAndWait(
  HANDLE hObjectToSignal,
  HANDLE hObjectToWaitOn,
  DWORD  dwMilliseconds,
  BOOL   bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObjectToSignal | <span class="sal sal-in">[in]</span> | HANDLE | Signal လုပ်မယ့် object ရဲ့ handle (event/mutex/semaphore) |
| hObjectToWaitOn | <span class="sal sal-in">[in]</span> | HANDLE | စောင့်မယ့် object ရဲ့ handle |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး စောင့်မယ့် အချိန် (ms)။ `INFINITE` = မပြီးမချင်း |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် APC ကြောင့် နိုးနိုင်တယ် |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/api/signalobjectandwait/values/)**

## Terms

### Handle အသေးစိတ်

hObjectToSignal — event/mutex/semaphore handle။ ရတဲ့နေရာ: CreateEventW / CreateMutexW / CreateSemaphoreW။ hObjectToWaitOn — စောင့်လို့ရတဲ့ object handle၊ SYNCHRONIZE အခွင့် လိုတယ်။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

`WAIT_OBJECT_0` / `WAIT_TIMEOUT` / `WAIT_IO_COMPLETION` / `WAIT_FAILED` တစ်ခုခု။

## Example

```c
DWORD r = SignalObjectAndWait(hDoneEvent, hReplyEvent, 5000, FALSE);
if (r == WAIT_OBJECT_0) printf("reply ready\n");
```

## Malicious usage

**Attacker view** — တိုက်ရိုက် အန္တရာယ် နည်းတယ်။ ဒါပေမယ့် malware ရဲ့ thread တွေ အချင်းချင်း ညှိနှိုင်းတဲ့နေရာမှာ synchronization API တွေ တွေ့ရတတ်ပြီး named event/mutex နာမည်တွေက infection marker ဖြစ်နေတတ်တယ်။

**Defender view** — Defense — ထူးဆန်းတဲ့ named synchronization object တွေကို စစ်ဆေးပါ။
