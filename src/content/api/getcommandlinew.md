---
name: GetCommandLineW
dll: kernel32.dll
header: processenv.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Program ကို စတင်ခဲ့တဲ့ command line စာသားအပြည့်အစုံကို ပြန်ပေးတာ — program နာမည်ရော argument တွေရော ပါတယ်။
why_use: >-
  Argument တွေကို ကိုယ်တိုင် ခွဲချင်တဲ့အခါ၊ ဒါမှမဟုတ် မူရင်းအတိုင်း log ပြချင်တဲ့အခါ သုံးတယ်။ ခွဲပြီးသားလိုချင်ရင် CommandLineToArgvW သုံး။
related: [CommandLineToArgvW, GetStartupInfoW, CreateProcessW]
pitfalls:
  - "ပြန်ရတဲ့ စာသားက system ပိုင်တာ — ပြင်လို့မရဘူး၊ free လည်း မလုပ်ရဘူး။"
  - "Program နာမည်ပိုင်းမှာ quote ပါနိုင်တယ် — ကိုယ်တိုင်ခွဲရင် quote စည်းကမ်း မှန်ရမယ်။"
keywords: [command line, arguments, argv, GetCommandLineA]
last_updated: "2026-12-31"
---

## Prototype

```c
LPWSTR GetCommandLineW();
```

## Parameters

မရှိဘူး — parameter မယူဘူး။

## Values

**[Return value Values →](/gwapi/api/getcommandlinew/values/)**

## Terms

## Return value

Command line စာသားရဲ့ လိပ်စာ။ Free မလုပ်ရဘူး။

## Example

```c
wprintf(L"cmd: %s\n", GetCommandLineW());
```

## Malicious usage

**Attacker view** — Command line ထဲမှာ password/token ထည့်ပေးထားရင် တခြား process တွေက process စာရင်းကနေ ဖတ်နိုင်တယ်။ Malware ကလည်း ကိုယ့် argument တွေကို စစ်ပြီး analysis ဟုတ်မဟုတ် ခန့်မှန်းတတ်တယ်။

**Defender view** — Sysmon Event 1 (ProcessCreate) ရဲ့ CommandLine အကွက်ပါ။

Defense — လျှို့ဝှက်ချက်ကို command line မှာ မထည့်ပါနဲ့။
