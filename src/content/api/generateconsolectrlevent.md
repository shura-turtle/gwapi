---
name: GenerateConsoleCtrlEvent
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Ctrl+C / Ctrl+Break နှိပ်သလိုမျိုး signal ကို console မျှသုံးနေတဲ့
  process တွေဆီ ပို့တယ်။
why_use: >-
  Child process ကို သပ်သပ်ရပ်ရပ် ရပ်ခိုင်းဖို့ (TerminateProcess လို အတင်းမသတ်ဘဲ) Ctrl+C ပို့တာမျိုးမှာ သုံးတယ်။
related: [SetConsoleCtrlHandler, AttachConsole, CreateProcessW]
pitfalls:
  - "CTRL_C_EVENT နဲ့ CTRL_BREAK_EVENT ပဲ ပို့လို့ရတယ် — CLOSE/LOGOFF/SHUTDOWN ပို့မရဘူး။"
  - "dwProcessGroupId = 0 ဆိုရင် ကိုယ့်အပါအဝင် console မျှသုံးတဲ့ process အကုန် ရတယ် — ကိုယ်ပါ မရပ်ချင်ရင် အရင် SetConsoleCtrlHandler(NULL, TRUE) နဲ့ ignore လုပ်ထား။"
  - "Target က ကိုယ့် console ကို မျှသုံးနေမှ ရတယ် — တခြား console က process ကို ပို့မရဘူး။"
keywords: [console, ctrl+c, signal, ရပ်ခိုင်း]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GenerateConsoleCtrlEvent(
  DWORD dwCtrlEvent,
  DWORD dwProcessGroupId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwCtrlEvent | <span class="sal sal-in">[in]</span> | DWORD | ပို့မယ့် event — `CTRL_C_EVENT` ဒါမှမဟုတ် `CTRL_BREAK_EVENT` |
| dwProcessGroupId | <span class="sal sal-in">[in]</span> | DWORD | Process group ID။ `0` ဆိုရင် console မျှသုံးတဲ့ အကုန်လုံး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwCtrlEvent တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `CTRL_C_EVENT` | `0` | Ctrl+C နှိပ်သလို |
| `CTRL_BREAK_EVENT` | `1` | Ctrl+Break နှိပ်သလို |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
/* ask children sharing this console to stop, but not us */
SetConsoleCtrlHandler(NULL, TRUE);   /* ignore Ctrl+C */
GenerateConsoleCtrlEvent(CTRL_C_EVENT, 0);
Sleep(1000);
SetConsoleCtrlHandler(NULL, FALSE);  /* stop ignoring */
```
