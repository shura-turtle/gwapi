---
name: WaitForSingleObjectEx
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object တစ်ခု signaled ဖြစ်တဲ့ထိ စောင့်တာ — APC ရောက်ရင် နိုးနိုင်တဲ့ ရွေးချယ်ခွင့် ပါတဲ့ version။
why_use: >-
  Overlapped I/O / APC အလုပ်တွေနဲ့ တွဲစောင့်ရတဲ့အခါ WaitForSingleObject အစား သုံးတယ်။
related: [WaitForSingleObject, WaitForMultipleObjectsEx, SignalObjectAndWait]
pitfalls:
  - "bAlertable ကို `TRUE` ပေးမှ APC ကြောင့် နိုးတယ် — `FALSE` ဆိုရင် WaitForSingleObject နဲ့ အတူတူပဲ။"
  - "INFINITE စောင့်ရင် တစ်ဖက်က မပြီးရင် တွဲပြီး hung ဖြစ်မယ်။"
keywords: [wait, alertable, APC, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WaitForSingleObjectEx(
  HANDLE hHandle,
  DWORD  dwMilliseconds,
  BOOL   bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | စောင့်မယ့် object ရဲ့ handle |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး စောင့်မယ့် အချိန် (ms)၊ `INFINITE` လည်း ရတယ် |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် APC ကြောင့် နိုးနိုင်တယ် |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/api/waitforsingleobjectex/values/)**

## Terms

### Handle အသေးစိတ်

hHandle — process/thread/event/mutex/semaphore စသဖြင့် စောင့်လို့ရတဲ့ object handle။ ရတဲ့နေရာ: CreateProcessW / CreateThread / CreateEventW စသဖြင့်။ SYNCHRONIZE အခွင့် လိုတယ်။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

`WAIT_OBJECT_0` / `WAIT_ABANDONED` / `WAIT_IO_COMPLETION` / `WAIT_TIMEOUT` / `WAIT_FAILED` တစ်ခုခု။

## Example

```c
DWORD r = WaitForSingleObjectEx(hThread, 5000, TRUE);
if (r == WAIT_IO_COMPLETION) printf("APC arrived\n");
```

## Malicious usage

**Attacker view** — Alertable wait က APC injection ရဲ့ ပစ်မှတ် ဖြစ်တတ်တယ် — thread က alertable အခြေအနေမှာ စောင့်နေရင် QueueUserAPC နဲ့ ထည့်ထားတဲ့ code က အဲဒီ thread မှာ run တယ် (T1055.004)။

**Defender view** — တခြား process ရဲ့ thread ဆီ APC queue လုပ်နေတဲ့ process ပါ။

Defense — မလိုရင် alertable wait မသုံးပါနဲ့၊ APC queue လုပ်တာကို EDR နဲ့ စောင့်ကြည့်ပါ။
