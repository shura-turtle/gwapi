---
name: ContinueDebugEvent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Debug event တစ်ခုကြောင့် ရပ်နေတဲ့ target thread ကို “ဆက်သွား” လို့
  ခွင့်ပြုပေးတာ။ WaitForDebugEvent နဲ့ အတွဲလိုက် သုံးရတယ်။
why_use: >-
  Event တစ်ခုရတိုင်း target ရပ်နေတယ်။ ကြည့်စရာကြည့်၊ ပြင်စရာပြင်ပြီးရင်
  ဒီ API နဲ့ ဆက်ခွင့်ပေးမှ program ဆက် run တယ်။ Exception ကို ကိုယ်
  ကိုင်တွယ်ပြီးပြီလား၊ မကိုင်တွယ်ဘူးလား ဆိုတာပါ ဒီမှာ ပြောရတယ်။
related: [WaitForDebugEvent, DebugActiveProcess]
pitfalls:
  - "Exception event မှာ DBG_CONTINUE ပေးရင် exception ကို ဖုံးလိုက်သလို ဖြစ်ပြီး program ဆက်သွားတယ်။ ကိုယ်မကိုင်တွယ်တဲ့ exception ဆိုရင် DBG_EXCEPTION_NOT_HANDLED ပေးရမယ် — မဟုတ်ရင် target ရဲ့ ကိုယ်ပိုင် error handling (SEH) အလုပ်မလုပ်တော့ဘူး။"
  - "PID/TID က WaitForDebugEvent က ပြန်ပေးတဲ့ struct ထဲက တန်ဖိုးတွေပဲ ပေးရတယ်။ မှားရင် FALSE ပြန်တယ်။"
keywords: [debug continue, DBG_CONTINUE, DBG_EXCEPTION_NOT_HANDLED, ဆက်သွား]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ContinueDebugEvent(
  DWORD dwProcessId,
  DWORD dwThreadId,
  DWORD dwContinueStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | Event ဖြစ်တဲ့ process ရဲ့ PID (`DEBUG_EVENT.dwProcessId`) |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | Event ဖြစ်တဲ့ thread ရဲ့ TID (`DEBUG_EVENT.dwThreadId`) |
| dwContinueStatus | <span class="sal sal-in">[in]</span> | DWORD | `DBG_CONTINUE` (0x00010002) = ကိုင်တွယ်ပြီးပြီ ဆက်သွား။ `DBG_EXCEPTION_NOT_HANDLED` (0x80010001) = ငါမကိုင်တွယ်ဘူး၊ target ကိုယ်တိုင် ရှင်းပါစေ |


## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode အဓိကများ Values →](/gwapi/api/continuedebugevent/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **SEH** | Structured Exception Handling — program ကိုယ်တိုင် သူ့ exception ကို ဖမ်းပြီး ရှင်းတဲ့ စနစ် (`__try/__except`) |
| **PID / TID** | Process ID / Thread ID နံပါတ်တွေ |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DEBUG_EVENT ev;
WaitForDebugEvent(&ev, INFINITE);

DWORD status = DBG_CONTINUE;
if (ev.dwDebugEventCode == EXCEPTION_DEBUG_EVENT &&
    ev.u.Exception.ExceptionRecord.ExceptionCode != EXCEPTION_BREAKPOINT) {
    /* breakpoint မဟုတ်တဲ့ exception ကို target ကိုယ်တိုင် ရှင်းပါစေ */
    status = DBG_EXCEPTION_NOT_HANDLED;
}
ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, status);
```
