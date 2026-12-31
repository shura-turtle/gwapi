---
name: OpenThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+ (Windows Server 2003+)
summary: >-
  OpenProcess ရဲ့ thread version — TID နံပါတ်ပေးပြီး thread handle ယူတာ။
  ဘာလုပ်ခွင့်လိုလဲ ဆိုတဲ့ access ကိုလည်း တစ်ခါတည်း တောင်းရတယ်။
why_use: >-
  တခြား process ရဲ့ thread ကို suspend လုပ်ဖို့၊ context ဖတ်ဖို့၊
  APC queue ထည့်ဖို့ handle လိုတဲ့အခါ သုံးတယ်။
related: [OpenProcess, GetCurrentThreadId, SuspendThread, QueueUserAPC]
pitfalls:
  - "လိုတဲ့ access ပဲတောင်း — THREAD_SUSPEND_RESUME, THREAD_GET_CONTEXT, THREAD_SET_CONTEXT စသဖြင့်။ THREAD_ALL_ACCESS က ကျဖို့များတယ်။"
keywords: [open thread, tid, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenThread(
  DWORD dwDesiredAccess,
  BOOL  bInheritHandle,
  DWORD dwThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | တောင်းတဲ့ access — ဥပမာ `THREAD_SUSPEND_RESUME \| THREAD_GET_CONTEXT` |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Child process ကို ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | ဖွင့်ချင်တဲ့ thread ရဲ့ TID |

## Values

**[dwDesiredAccess (THREAD_*), Standard rights Values →](/gwapi/api/openthread/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **TID** | Thread ID၊ thread တစ်ခုချင်းစီရဲ့ နံပါတ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL` + `GetLastError()`။ Access မလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
HANDLE t = OpenThread(THREAD_SUSPEND_RESUME, FALSE, tid);
if (t) { SuspendThread(t); ResumeThread(t); CloseHandle(t); }
```

## Malicious usage

**Attacker view** — Thread တစ်ခုကို handle ယူတာက APC injection (T1055.004) နဲ့ thread hijacking (T1055.003) ရဲ့ ကြိုတင်အဆင့် — THREAD_SET_CONTEXT / THREAD_SUSPEND_RESUME access နဲ့ ဖွင့်ပြီးမှ queue APC လုပ်တာ၊ context ပြောင်းတာတွေ ဆက်လုပ်တယ်။

**Defender view** — Sysmon မှာ thread access အတွက် သီးသန့် event မရှိလို့ ကာကွယ်သူတွေက ETW Threat Intelligence နဲ့ EDR ရဲ့ thread-access telemetry ကို ကြည့်တယ်။ GrantedAccess မှာ SET_CONTEXT ပါပြီး source က debugger မဟုတ်တာက သံသယဖြစ်စရာပဲ။

Defense — ETW-TI thread access event တွေကို collect လုပ်ပြီး SET_CONTEXT access ကို အထူး alert ထားပါ။
