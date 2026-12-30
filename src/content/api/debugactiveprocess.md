---
name: DebugActiveProcess
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Run နေပြီးသား process တစ်ခုကို debugger အဖြစ် ဝင်တွဲ (attach) လိုက်တာ။
  တွဲပြီးရင် အဲဒီ process မှာ ဖြစ်တဲ့ exception, DLL load, thread အသစ် စတဲ့
  debug event တွေကို ကိုယ့် program က လက်ခံရတော့တယ်။
why_use: >-
  Debugger ရေးတဲ့အခါ နည်းနှစ်နည်း ရှိတယ် — process ကို ကိုယ်တိုင် စဖွင့်တာ
  (CreateProcessW + DEBUG_PROCESS flag) နဲ့ run နေပြီးသားကို ဝင်တွဲတာ။
  ဒီ API က ဒုတိယနည်း အတွက်ပဲ။
related: [DebugActiveProcessStop, WaitForDebugEvent, ContinueDebugEvent, CreateProcessW]
pitfalls:
  - "Attach လိုက်တာနဲ့ target process ရဲ့ thread အားလုံး ခဏ ရပ်သွားတယ်။ WaitForDebugEvent နဲ့ event ဖတ်ပြီး ContinueDebugEvent နဲ့ ဆက်ခွင့်ပေးမှ ပြန်လှုပ်တယ်။"
  - "ကိုယ့် debugger program ပိတ်သွားရင် ပုံမှန်အားဖြင့် target process ကိုပါ သတ်ပစ်တယ်။ မသတ်စေချင်ရင် DebugSetProcessKillOnExit(FALSE) ကို ကြိုခေါ်ထား။"
  - "အခွင့်မရှိရင် ERROR_ACCESS_DENIED (5) ကျတယ်။ တခြား user / admin process ကို တွဲဖို့ SeDebugPrivilege လိုတတ်တယ်။"
keywords: [debug, attach, debugger တွဲ, DebugActiveProcessA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DebugActiveProcess(
  DWORD dwProcessId
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| dwProcessId | DWORD | တွဲမယ့် process ရဲ့ PID (နံပါတ်)။ Handle မဟုတ်ဘူး — နံပါတ်ပဲ ပေးရတယ် |

## တန်ဖိုးများ

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode အဓိကများ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/debugactiveprocess/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Debugger** | တခြား program ကို ရပ်လိုက်၊ တစ်ဆင့်ချင်း လျှောက်လိုက်၊ memory ကြည့်လိုက် လုပ်နိုင်တဲ့ program။ ဥပမာ x64dbg, WinDbg |
| **Attach** | Run နေပြီးသား process ကို debugger ဝင်တွဲတာ |
| **Debug event** | Target မှာ ဖြစ်တဲ့ အဖြစ်အပျက် သတင်းပို့ချက် — exception ဖြစ်တာ၊ DLL load တာ၊ thread အသစ်ပေါ်တာ စသဖြင့် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း။ PID, flag, အရွယ်အစားတွေမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။ PID မရှိရင် `ERROR_INVALID_PARAMETER` (87)၊ အခွင့်မရှိရင် `ERROR_ACCESS_DENIED` (5) ကျတတ်တယ်။

## Example

```c
DWORD pid = 1234;   /* target ရဲ့ PID */
if (!DebugActiveProcess(pid)) {
    printf("attach fail: %lu\n", GetLastError());
    return 1;
}
/* အခုကစပြီး WaitForDebugEvent နဲ့ event တွေ ဖတ်ရမယ် */
DEBUG_EVENT ev;
while (WaitForDebugEvent(&ev, INFINITE)) {
    /* ev.dwDebugEventCode ကြည့်ပြီး လုပ်စရာလုပ် */
    ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, DBG_CONTINUE);
}
```
