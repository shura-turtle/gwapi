---
name: WaitForDebugEvent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Debug လုပ်နေတဲ့ process မှာ အဖြစ်အပျက် (debug event) တစ်ခုခု ဖြစ်လာတဲ့အထိ
  စောင့်ပြီး အဲဒီ သတင်းကို DEBUG_EVENT struct ထဲ ထည့်ပေးတာ။
  Debugger ရဲ့ အဓိက loop က ဒီ API ပဲ။
why_use: >-
  Exception ဖြစ်တာ၊ DLL load တာ၊ thread/process အသစ်ပေါ်တာ၊ output စာသား
  ထွက်လာတာ — ဒါတွေအားလုံးကို ဒီ API ကနေ တစ်ခုချင်း လက်ခံရတယ်။
  Event ရတိုင်း target ရပ်နေပြီး ContinueDebugEvent ခေါ်မှ ဆက်သွားတယ်။
related: [ContinueDebugEvent, DebugActiveProcess, CreateProcessW]
pitfalls:
  - "Event တစ်ခုရပြီး ContinueDebugEvent မခေါ်သေးသရွေ့ target process ရပ်နေတယ်။ Loop ထဲက ထွက်သွားရင် target အေးခဲနေမယ်။"
  - "dwMilliseconds ကို 0 ပေးရင် မစောင့်ဘဲ ချက်ချင်းပြန်တယ် — event မရှိရင် FALSE နဲ့ ERROR_SEM_TIMEOUT (121) ကျတယ်။ ဒါက error အစစ် မဟုတ်ဘူး။"
keywords: [debug event, debugger loop, DEBUG_EVENT, exception စောင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WaitForDebugEvent(
  LPDEBUG_EVENT lpDebugEvent,
  DWORD         dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpDebugEvent | <span class="sal sal-out">[out]</span> | LPDEBUG_EVENT | အဖြေ လက်ခံမယ့် `DEBUG_EVENT` struct ရဲ့ လိပ်စာ။ `dwDebugEventCode` က ဘာဖြစ်တာလဲ ပြောတယ် |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး ဘယ်လောက် စောင့်မလဲ (millisecond)။ `INFINITE` ဆိုရင် event ရတဲ့ထိ စောင့် |

## Event အမျိုးအစားများ (dwDebugEventCode)

| Code | အဓိပ္ပာယ် |
|---|---|
| `CREATE_PROCESS_DEBUG_EVENT` (3) | Process စပေါ်ပြီ — exe handle, စတင်လိပ်စာ ပါတယ် |
| `CREATE_THREAD_DEBUG_EVENT` (2) | Thread အသစ်ပေါ်ပြီ |
| `EXCEPTION_DEBUG_EVENT` (1) | Exception ဖြစ်ပြီ — breakpoint, access violation စသဖြင့်။ `u.Exception` ထဲ ကြည့် |
| `LOAD_DLL_DEBUG_EVENT` (6) | DLL တစ်ခု load ဖြစ်ပြီ |
| `UNLOAD_DLL_DEBUG_EVENT` (7) | DLL တစ်ခု unload ဖြစ်ပြီ |
| `OUTPUT_DEBUG_STRING_EVENT` (8) | Target က OutputDebugStringW နဲ့ စာသား ပို့လိုက်ပြီ |
| `EXIT_THREAD_DEBUG_EVENT` (4) | Thread တစ်ခု ပြီးသွားပြီ |
| `EXIT_PROCESS_DEBUG_EVENT` (5) | Process ပြီးသွားပြီ — exit code ပါတယ် |
| `RIP_EVENT` (9) | Debug လုပ်နေတဲ့ process ကို ဆက်ထိန်းလို့ မရတော့ဘူး |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode အဓိကများ Values →](/gwapi/api/waitfordebugevent/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPDEBUG_EVENT` | `DEBUG_EVENT` struct ရဲ့ လိပ်စာ။ API က ဒီ struct ထဲ အဖြေ ရေးပေးတယ် |
| **Exception** | Program run နေတုန်း ဖြစ်တဲ့ အမှား/အဖြစ်အပျက် — မရှိတဲ့ memory ထိတာ (access violation)၊ breakpoint ရောက်တာ စသဖြင့် |
| **INFINITE** | အချိန်အကန့်အသတ် မရှိ စောင့်မယ်လို့ ပြောတဲ့ တန်ဖိုး (0xFFFFFFFF) |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = event ရပြီ၊ `FALSE` = ကျရှုံး/အချိန်ပြည့် |

## Return value

Event ရရင် `TRUE` နဲ့ struct ထဲမှာ အချက်အလက် ရတယ်။ အချိန်ပြည့်ရင် (ဒါမှမဟုတ် ကျရင်) `FALSE` + `GetLastError()`။

## Example

```c
DEBUG_EVENT ev;
while (WaitForDebugEvent(&ev, INFINITE)) {
    switch (ev.dwDebugEventCode) {
    case EXCEPTION_DEBUG_EVENT:
        printf("exception: %08lx\n",
               ev.u.Exception.ExceptionRecord.ExceptionCode);
        break;
    case LOAD_DLL_DEBUG_EVENT:
        printf("DLL load\n");
        break;
    case EXIT_PROCESS_DEBUG_EVENT:
        printf("process exit: %lu\n", ev.u.ExitProcess.dwExitCode);
        return 0;
    }
    ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, DBG_CONTINUE);
}
```


## Malicious usage

**Attacker view** — **Technique — Debugger ထိန်းချုပ်မှုနဲ့ process hollowing အထောက်အကူ (MITRE ATT&CK T1055.012 Process Hollowing)။** `WaitForDebugEvent` က debugger က debuggee ရဲ့ event (process စတာ၊ DLL load တာ၊ exception) တွေကို စောင့်ယူတဲ့ function ပါ။ တိုက်ခိုက်သူက ကိုယ်ဖန်တီးထားတဲ့ process ကို debugger အဖြစ် ထိန်းထားပြီး အချိန်ကိုက်မှာ memory ကို ပြင်ရေးတာမျိုး လုပ်နိုင်လို့ process hollowing လို နည်းတွေမှာ အထောက်အကူ ဖြစ်နိုင်တယ်။ ပုံမှန် debugger တွေလည်း ဒါကို သုံးတာမို့ context က အရေးကြီးတယ် — ဘယ် process က ဘယ်သူ့ကို debug လုပ်နေသလဲ ဆိုတာပါ။

**Defender view** — Sysmon Event ID 1 (ProcessCreate) မှာ parent က ပုံမှန်မဟုတ်ဘဲ child ကို debug flag နဲ့ စထားတာ၊ Event ID 10 (ProcessAccess) မှာ debug အခွင့်အရေးနဲ့ ဝင်တာ။ Child process ရဲ့ disk ပေါ်က image နဲ့ memory ထဲက code မတူရင် hollowing အချက်ပြပါ။

Defense — EDR မှာ parent-child process ဆက်စပ်မှုနဲ့ memory-image မတူညီမှုကို စောင့်ကြည့်ထားပါ။
