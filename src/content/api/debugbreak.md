---
name: DebugBreak
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် program ကိုယ် အဲဒီနေရာမှာ တမင် ရပ်ပစ်တာ။ Debugger တွဲထားရင်
  debugger က အဲဒီနေရာမှာ ရပ်ပြတယ်။ Code ထဲ breakpoint တစ်ခု
  ကြိုထည့်ထားသလိုပဲ။
why_use: >-
  “ဒီနေရာ ရောက်ရင် ရပ်ပြီး ကြည့်ချင်တယ်” ဆိုတဲ့ နေရာတွေမှာ ထည့်ထားတယ်။
  Debugger မတွဲထားရင် exception ဖြစ်ပြီး program crash နိုင်လို့
  debug build မှာပဲ သုံးကြတယ်။
related: [IsDebuggerPresent, OutputDebugStringW, WaitForDebugEvent]
pitfalls:
  - "Debugger မရှိရင် EXCEPTION_BREAKPOINT ကို ဘယ်သူမှ မဖမ်းတဲ့အတွက် program ရပ်သွားတယ် (JIT debugger မေးတာ ဒါမှမဟုတ် crash)။ Release build ထဲ မကျန်အောင် သတိထား။"
  - "အတွင်းပိုင်းမှာ int3 instruction (0xCC) ကို run တာ။ ဒါကြောင့် reverse engineering လုပ်ရင် 0xCC byte တွေ တွေ့ရင် breakpoint/debug နေရာလို့ မှန်းလို့ရတယ်။"
keywords: [breakpoint, int3, ရပ်, EXCEPTION_BREAKPOINT]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID DebugBreak(
  VOID
);
```

## Parameter များ

Parameter မရှိဘူး။ ခေါ်လိုက်တာနဲ့ အဲဒီနေရာမှာ ရပ်တယ်။

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `VOID` | ဘာမှ မပေးဘူး / ဘာမှ ပြန်မပေးဘူး လို့ ဆိုလိုတယ် |
| **int3** | CPU instruction တစ်ခု (byte တန်ဖိုး 0xCC)။ Run မိရင် breakpoint exception ဖြစ်တယ် |
| **JIT debugger** | Crash ဖြစ်မှ Windows က “debugger နဲ့ ဖွင့်မလား” လို့ မေးပြီး ခေါ်ပေးတဲ့ debugger |

## Return value

ပြန်မပေးဘူး။ Debugger က ဆက်ခွင့်ပေးရင် နောက် instruction ကနေ ဆက် run တယ်။

## Example

```c
if (value < 0) {
    /* မဖြစ်သင့်တဲ့ အခြေအနေ — debugger ရှိရင် ဒီမှာ ရပ်ကြည့်မယ် */
    if (IsDebuggerPresent())
        DebugBreak();
}
```
