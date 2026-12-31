---
name: WaitForMultipleObjectsEx
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Object အများကြီးထဲက တစ်ခု/အကုန် signaled ဖြစ်တဲ့ထိ စောင့်တာ — APC ကြောင့် နိုးနိုင်တဲ့ version။
why_use: >-
  Thread အများကြီး ပြီးတာကို စောင့်ရင်း APC/overlapped I/O လည်း လက်ခံချင်တဲ့အခါ သုံးတယ်။
related: [WaitForMultipleObjects, WaitForSingleObjectEx, MsgWaitForMultipleObjects]
pitfalls:
  - "Handle အများဆုံး 64 ခု (MAXIMUM_WAIT_OBJECTS) ပဲ ရတယ်။"
  - "bWaitAll `TRUE` နဲ့ mutex တွေ ပါရင် အကုန်ရမှ ပြန်တယ် — deadlock သတိထား။"
keywords: [wait, multiple, alertable, APC]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WaitForMultipleObjectsEx(
  DWORD        nCount,
  const HANDLE *lpHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds,
  BOOL         bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | Handle အရေအတွက် (အများဆုံး 64) |
| lpHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | စောင့်မယ့် handle များ စာရင်း |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = အကုန် signaled ဖြစ်မှ၊ `FALSE` = တစ်ခုဖြစ်ရင် ရပြီ |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး စောင့်မယ့် အချိန် (ms)၊ `INFINITE` လည်း ရတယ် |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် APC ကြောင့် နိုးနိုင်တယ် |

## Values

**[Return value, ကန့်သတ်ချက် Values →](/gwapi/api/waitformultipleobjectsex/values/)**

## Terms

### Handle အသေးစိတ်

lpHandles ထဲက handle တစ်ခုချင်းစီ — စောင့်လို့ရတဲ့ object handle၊ SYNCHRONIZE အခွင့် လိုတယ်။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `const HANDLE*` | Handle စာရင်း (array) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

Signaled ဖြစ်တဲ့ handle ရဲ့ index ကို `WAIT_OBJECT_0` နဲ့ ပေါင်းပြန်တယ်။ APC ဆိုရင် `WAIT_IO_COMPLETION`၊ အချိန်ကုန်ရင် `WAIT_TIMEOUT`။

## Example

```c
HANDLE hs[2] = { hThread1, hThread2 };
DWORD r = WaitForMultipleObjectsEx(2, hs, TRUE, INFINITE, TRUE);
```

## Malicious usage

**Attacker view** — Alertable wait က APC injection ပစ်မှတ် ဖြစ်တတ်တယ် (T1055.004) — စောင့်နေတဲ့ thread မှာ queue လုပ်ထားတဲ့ code run တယ်။

**Defender view** — Defense — မလိုရင် alertable wait မသုံးပါနဲ့၊ တခြား process ဆီ APC queue လုပ်တာကို စောင့်ကြည့်ပါ။
