---
name: MsgWaitForMultipleObjects
dll: user32.dll
header: winuser.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object တွေ signaled ဖြစ်တာကိုရော window message ရောက်လာတာကိုရော တစ်ပြိုင်နက် စောင့်တာ။
why_use: >-
  UI thread က thread/process ပြီးတာကို စောင့်ရင်း window ကို freeze မဖြစ်အောင် message တွေလည်း လက်ခံနိုင်ဖို့ သုံးတယ်။
related: [WaitForMultipleObjects, WaitForSingleObject, GetMessageW]
pitfalls:
  - "Message ရောက်လို့ နိုးလာရင် message ကို ကိုယ်တိုင် PeekMessage/GetMessage နဲ့ ယူရတယ် — ဒီ API က မယူပေးဘူး။"
  - "dwWakeMask မှာ မပါတဲ့ message အမျိုးအစားဆို နိုးမလာဘူး။"
keywords: [wait, message, UI thread, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD MsgWaitForMultipleObjects(
  DWORD        nCount,
  const HANDLE *pHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds,
  DWORD        dwWakeMask
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | pHandles ထဲက handle အရေအတွက် (အများဆုံး 63) |
| pHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | စောင့်မယ့် handle များ စာရင်း |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = အကုန် signaled ဖြစ်မှ၊ `FALSE` = တစ်ခုဖြစ်ရင် ရပြီ |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး စောင့်မယ့် အချိန် (ms)၊ `INFINITE` လည်း ရတယ် |
| dwWakeMask | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် message အမျိုးအစား ရောက်ရင် နိုးမလဲ — ပုံမှန် `QS_ALLINPUT` |

## Values

**[dwWakeMask, Return value Values →](/gwapi/api/msgwaitformultipleobjects/values/)**

## Terms

### Handle အသေးစိတ်

pHandles ထဲက handle တစ်ခုချင်းစီ — process/thread/event/mutex စသဖြင့် စောင့်လို့ရတဲ့ object handle၊ SYNCHRONIZE အခွင့် လိုတယ်။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `const HANDLE*` | Handle စာရင်း (array) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

Handle တစ်ခုကြောင့်ဆို `WAIT_OBJECT_0 + index`၊ message ကြောင့်ဆို `WAIT_OBJECT_0 + nCount`၊ အချိန်ကုန်ရင် `WAIT_TIMEOUT`။

## Example

```c
DWORD r = MsgWaitForMultipleObjects(1, &hThread, FALSE, INFINITE, QS_ALLINPUT);
if (r == WAIT_OBJECT_0 + 1) { /* message arrived: fetch with PeekMessage */ }
```

## Malicious usage

**Attacker view** — UI thread မှာ စောင့်ရင်း message လက်ခံနိုင်တာကို malware က keylogger/message hook နဲ့ တွဲသုံးတတ်တယ်။ တိုက်ရိုက် အန္တရာယ်တော့ နည်းတယ်။

**Defender view** — Defense — မလိုအပ်တဲ့ global hook တွေနဲ့ message စောင့်နေတဲ့ ထူးဆန်းတဲ့ process တွေကို စစ်ပါ။
