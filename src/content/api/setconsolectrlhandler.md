---
name: SetConsoleCtrlHandler
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Ctrl+C, console ပိတ်တာ စတဲ့ event ရောက်ရင် ကိုယ့် function ကို
  Windows က ပြန်ခေါ်ပေးအောင် မှတ်ပုံတင်တယ် (ဒါမှမဟုတ် ဖြုတ်တယ်)။
why_use: >-
  Ctrl+C နှိပ်ရင် ဖိုင်တွေ သပ်သပ်ရပ်ရပ် ပိတ်ပြီး ထွက်ဖို့၊ ဒါမှမဟုတ် Ctrl+C ကို လုံးဝ ignore လုပ်ဖို့ သုံးတယ်။
related: [GenerateConsoleCtrlEvent, AllocConsole, FreeConsole]
pitfalls:
  - "Handler က thread အသစ်ပေါ်မှာ run တယ် — main thread နဲ့ တစ်ပြိုင်နက် ဖြစ်နိုင်လို့ shared data ကို lock နဲ့ ကာ။"
  - "CTRL_CLOSE_EVENT ရောက်ရင် အချိန်အကန့်အသတ်ပဲ ရတယ် (စက္ကန့်အနည်းငယ်) — ပြီးရင် process ကို အတင်း သတ်တယ်။"
  - "Handler က TRUE ပြန်ရင် event ကို ကိုင်တွယ်ပြီးသား၊ FALSE ဆိုရင် နောက် handler / default အပြုအမူ ဆက်သွားတယ်။"
keywords: [console, ctrl+c, handler, callback, ပိတ်တဲ့ event]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleCtrlHandler(
  PHANDLER_ROUTINE HandlerRoutine,
  BOOL             Add
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| HandlerRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PHANDLER_ROUTINE | Event ရောက်ရင် ခေါ်မယ့် ကိုယ့် function။ Ctrl+C ignore လုပ်ချင်ရင် `NULL` + Add=TRUE |
| Add | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = handler ထည့်၊ `FALSE` = ဖြုတ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Handler ကို ရောက်တဲ့ event များ / events

| Name | Hex | Meaning |
|---|---|---|
| `CTRL_C_EVENT` | `0` | Ctrl+C နှိပ်တာ |
| `CTRL_BREAK_EVENT` | `1` | Ctrl+Break နှိပ်တာ |
| `CTRL_CLOSE_EVENT` | `2` | Console window ပိတ်တာ |
| `CTRL_LOGOFF_EVENT` | `5` | User log off လုပ်တာ (service တွေပဲ ရတယ်) |
| `CTRL_SHUTDOWN_EVENT` | `6` | System shutdown (service တွေပဲ ရတယ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLER_ROUTINE` | Ctrl+C လို event ရောက်ရင် Windows က ပြန်ခေါ်ပေးမယ့် ကိုယ့် function ရဲ့ လိပ်စာ (callback) |
| `BOOL` | TRUE (0 မဟုတ်) / FALSE (0)။ API အောင်မြင်/ကျ ပြဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
static volatile BOOL g_stop = FALSE;
BOOL WINAPI Handler(DWORD type) {
    if (type == CTRL_C_EVENT) { g_stop = TRUE; return TRUE; }
    return FALSE;
}
/* in main: */
SetConsoleCtrlHandler(Handler, TRUE);
```
