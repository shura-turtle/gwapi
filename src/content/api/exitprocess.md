---
name: ExitProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  လက်ရှိ process တစ်ခုလုံးကို ရပ်ပြီး exit code တစ်ခု ပေးခဲ့တာ။ ပြန်လာစရာ မရှိဘူး။
why_use: >-
  Program ပြီးတဲ့အခါ ရလဒ်ကို ခေါ်တဲ့သူ (parent/shell) သိအောင် code ပေးဖို့။
related: [TerminateProcess, GetExitCodeProcess, ExitThread]
pitfalls:
  - "DLL တွေရဲ့ cleanup (DLL_PROCESS_DETACH) ကို ခေါ်ပေးတယ် — TerminateProcess က မခေါ်ဘူး။ အဲဒါကွာတယ်။"
  - "Buffer ထဲက data flush မလုပ်ရသေးရင် ပျောက်နိုင်တယ် — မထွက်ခင် သိမ်းထား။"
keywords: [exit, quit, exit code]
last_updated: "2026-12-31"
---

## Prototype

```c
VOID ExitProcess(
  UINT uExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uExitCode | <span class="sal sal-in">[in]</span> | UINT | Parent က GetExitCodeProcess နဲ့ ဖတ်မယ့် exit code။ ပုံမှန် `0` = အောင်မြင် |

## Values

**[uExitCode Values →](/gwapi/api/exitprocess/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | 32-bit အပေါင်းကိန်း။ DWORD နဲ့ အရွယ်တူ၊ အဓိပ္ပာယ်ပဲ ကွာတယ် |

## Return value

ပြန်မလာဘူး — process ပြီးသွားပြီ။

## Example

```c
if (!save_data()) ExitProcess(1);
ExitProcess(0);
```

## Malicious usage

**Attacker view** — Malware က analysis တွေ့ရင် ချက်ချင်း ထွက်သွားပြီး၊ ဒါမှမဟုတ် ကိုယ့် အလုပ်ပြီးရင် အစအန ဖျောက်ဖို့ မြန်မြန်ထွက်တတ်တယ်။ Exit code ကိုလည်း အချက်ပြဖို့ သုံးနိုင်တယ်။

**Defender view** — Defense — process ထွက်သွားတာကိုပါ Sysmon Event 5 (ProcessTerminate) နဲ့ မှတ်ထားပါ။
