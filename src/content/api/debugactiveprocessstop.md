---
name: DebugActiveProcessStop
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  DebugActiveProcess နဲ့ တွဲထားတဲ့ process ကို debugger ကနေ ပြန်ဖြုတ်
  (detach) ပေးတာ။ ဖြုတ်ပြီးရင် target process က သူ့ဘာသာ ဆက် run တယ်။
why_use: >-
  Debugger ကနေ ထွက်ချင်ပေမယ့် target program ကို မသတ်ချင်တဲ့အခါ သုံးတယ်။
  ဒါမခေါ်ဘဲ debugger ပိတ်လိုက်ရင် target ပါ သေသွားတတ်တယ်။
related: [DebugActiveProcess, WaitForDebugEvent, ContinueDebugEvent]
pitfalls:
  - "Detach မလုပ်ခင် ရပ်ထားတဲ့ thread တွေ၊ ထည့်ထားတဲ့ breakpoint (int3) တွေ အရင် ပြန်ရှင်းထား။ Breakpoint ကျန်နေရင် debugger မရှိတော့တဲ့အခါ target crash တယ်။"
  - "ကိုယ် attach မလုပ်ထားတဲ့ PID ပေးရင် FALSE ပြန်တယ်။"
keywords: [debug, detach, debugger ဖြုတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DebugActiveProcessStop(
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | ဖြုတ်မယ့် process ရဲ့ PID။ DebugActiveProcess မှာ ပေးခဲ့တဲ့ နံပါတ်ပဲ |

## Values

**[DEBUG_EVENT.dwDebugEventCode, ContinueDebugEvent dwContinueStatus, EXCEPTION_RECORD.ExceptionCode အဓိကများ Values →](/gwapi/api/debugactiveprocessstop/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Detach** | Debugger တွဲထားတာကို ဖြုတ်ပြီး target ကို လွတ်လွတ်လပ်လပ် ဆက် run ခွင့်ပေးတာ |
| **Breakpoint** | Debugger က target ရဲ့ code ထဲ ထည့်ထားတဲ့ ရပ်မှတ်။ အဲဒီနေရာ ရောက်ရင် process ရပ်သွားတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* ... debug လုပ်ပြီးပြီ၊ target ကို မသတ်ဘဲ ဖြုတ်မယ် ... */
if (!DebugActiveProcessStop(pid)) {
    printf("detach fail: %lu\n", GetLastError());
}
/* target ဆက် run နေပြီ၊ ကိုယ့် debugger ပိတ်လို့ရပြီ */
```
