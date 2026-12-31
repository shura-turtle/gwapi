---
name: AllocConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console မရှိတဲ့ process (GUI app လိုမျိုး) အတွက် console window အသစ်တစ်ခု ဆောက်ပေးတယ်။
  ရပြီးရင် stdin/stdout/stderr က အဲဒီ console ကို ညွှန်သွားတယ်။
why_use: >-
  GUI app ကို debug လုပ်ရင်း printf output ကြည့်ချင်တဲ့အခါ၊ ဒါမှမဟုတ် console မရှိတဲ့ service ကနေ စာထုတ်ချင်တဲ့အခါ သုံးတယ်။
related: [FreeConsole, AttachConsole, GetConsoleWindow, WriteConsoleW]
pitfalls:
  - "Process မှာ console ရှိပြီးသားဆို ကျတယ် — ERROR_ACCESS_DENIED (5)။ အရင် GetConsoleWindow() NULL ဟုတ်မဟုတ် စစ်ထား။"
  - "AllocConsole ပြီးရင် CRT ရဲ့ stdout (printf) က အလိုအလျောက် မလိုက်လာတတ်ဘူး — freopen_s(\"CONOUT$\", \"w\", stdout) နဲ့ ပြန်ချိတ်ရတယ်။"
keywords: [console, console အသစ်, debug console, CONOUT$]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AllocConsole(void);
```

## Parameters

Parameter မရှိဘူး။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | TRUE (0 မဟုတ်) / FALSE (0)။ API အောင်မြင်/ကျ ပြဖို့ သုံးတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။ Console ရှိပြီးသားဆို `ERROR_ACCESS_DENIED` (5)။

## Example

```c
if (GetConsoleWindow() == NULL) {
    AllocConsole();
    FILE* f;
    freopen_s(&f, "CONOUT$", "w", stdout);
    printf("debug console ready\n");
}
```

## Malicious usage

**Attacker view** — GUI ပုံစံနဲ့ ဟန်ဆောင်ထားတဲ့ malware က နောက်ကွယ်မှာ console ဖွင့်ပြီး shell command တွေ run တာ၊ reverse shell ရဲ့ input/output ကို console နဲ့ ချိတ်တာမျိုး လုပ်တတ်တယ်။ Window ပေါ်လာတာကို ဖုံးဖို့ GetConsoleWindow + ShowWindow(SW_HIDE) နဲ့ တွဲသုံးတတ်တယ်။

**Defender view** — GUI process ကနေ console window ရုတ်တရက် ပေါ်လာတာ၊ cmd.exe/powershell.exe ကို GUI app က မွေးထုတ်တာမျိုးပါ။

Defense — process tree ကို Sysmon Event 1 (ProcessCreate) နဲ့ စောင့်ကြည့်ပြီး ပုံမှန်မဟုတ်တဲ့ parent-child ဆက်နွယ်မှုကို alert တင်ပါ။
