---
name: AttachConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ရဲ့ console ကို ကိုယ့် process က ဝင်ချိတ်တယ်။
  ချိတ်ပြီးရင် ကိုယ့် stdin/stdout က အဲဒီ console ကို သွားတယ်။
why_use: >-
  GUI app ကို terminal ကနေ run တဲ့အခါ အဲဒီ terminal ထဲကိုပဲ စာပြန်ထုတ်ချင်ရင် ATTACH_PARENT_PROCESS နဲ့ သုံးတယ် (ဥပမာ pythonw / GUI tool တွေ)။
related: [AllocConsole, FreeConsole, GetConsoleWindow, WriteConsoleW]
pitfalls:
  - "ကိုယ့်မှာ console ရှိပြီးသားဆို ကျတယ် (ERROR_ACCESS_DENIED 5) — အရင် FreeConsole လုပ်ရတယ်။"
  - "Target process မှာ console မရှိရင် ERROR_INVALID_HANDLE (6) ကျတယ်။ Parent က GUI/explorer ဆိုရင် ဒါပဲ ဖြစ်တတ်တယ်။"
  - "CRT stdout က အလိုအလျောက် မလိုက်ဘူး — freopen_s(\"CONOUT$\",...) နဲ့ ပြန်ချိတ်ရတယ်။"
keywords: [console, console ချိတ်, ATTACH_PARENT_PROCESS, parent terminal]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AttachConsole(
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | ချိတ်မယ့် console ပိုင်တဲ့ process ရဲ့ PID။ Parent ရဲ့ console ဆို `ATTACH_PARENT_PROCESS` ((DWORD)-1) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwProcessId တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `ATTACH_PARENT_PROCESS` | `0xFFFFFFFF (-1)` | Parent process ရဲ့ console ကို ချိတ် |
| `(PID)` | `—` | အဲဒီ PID ရဲ့ console ကို ချိတ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
if (AttachConsole(ATTACH_PARENT_PROCESS)) {
    FILE* f;
    freopen_s(&f, "CONOUT$", "w", stdout);
    printf("hello from GUI app\n");
}
```

## Malicious usage

**Attacker view** — တခြား process ရဲ့ console ကို ဝင်ချိတ်နိုင်တာက console injection ရဲ့ အစဖြစ်နိုင်တယ် — ချိတ်ပြီးရင် WriteConsoleInput နဲ့ အဲဒီ console ထဲကို ကိုယ်ရိုက်သလို key တွေ ပို့ပြီး command run ခိုင်းလို့ရတယ် (ဥပမာ admin ရဲ့ terminal ထဲကို)။ Session တူ၊ integrity level တူရင် လုပ်လို့ရတတ်တယ်။

**Defender view** — ပုံမှန်မဟုတ်တဲ့ process က admin/shell console ကို attach လုပ်တာ၊ ကိုယ်မရိုက်ဘဲ terminal ထဲ command တွေ ဝင်လာတာမျိုးပါ။

Defense — admin terminal ကို သီးသန့် session/integrity နဲ့ run ပါ၊ မလိုတဲ့ process တွေကို တူညီ session မှာ မထားပါနဲ့။
