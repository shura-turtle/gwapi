---
name: FreeConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Process ကို သူ့ရဲ့ console ကနေ ခွာထုတ်တယ်။ Console ကို သုံးနေတဲ့ process
  နောက်ဆုံးတစ်ခုဖြစ်ရင် console window ကိုယ်တိုင်ပါ ပိတ်သွားတယ်။
why_use: >-
  AllocConsole နဲ့ ဖွင့်ထားတဲ့ debug console ကို ပြန်ပိတ်ချင်တဲ့အခါ၊ ဒါမှမဟုတ် တခြား console ကို AttachConsole နဲ့ ပြောင်းချိတ်ခင် အရင်ခွာဖို့ သုံးတယ်။
related: [AllocConsole, AttachConsole, GetConsoleWindow]
pitfalls:
  - "ခွာပြီးရင် std handle တွေ အလုပ်မလုပ်တော့ဘူး — printf/WriteConsole က ကျမယ်။"
  - "Console တစ်ခုကို process အများကြီး မျှသုံးနေရင် ကိုယ်ခွာရုံနဲ့ window မပိတ်ဘူး — နောက်ဆုံး process ခွာမှ ပိတ်တယ်။"
keywords: [console, console ခွာ, console ပိတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL FreeConsole(void);
```

## Parameters

Parameter မရှိဘူး။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | TRUE (0 မဟုတ်) / FALSE (0)။ API အောင်မြင်/ကျ ပြဖို့ သုံးတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။ Console မရှိတဲ့ process က ခေါ်ရင် ကျတယ်။

## Example

```c
AllocConsole();
/* ... debug output ... */
FreeConsole();   /* console window closes */
```
