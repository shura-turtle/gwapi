---
name: ProcessIdToSessionId
dll: kernel32.dll
header: processthreadsapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခု (PID နံပါတ်ပေးပြီး) ဘယ် session ထဲမှာ run နေလဲ မေးတာ။
  Session ဆိုတာ user login အခန်း တစ်ခုချင်းစီ — service တွေက session 0၊
  desktop user က ပုံမှန် session 1 ကနေစတယ်။
why_use: >-
  Process စာရင်းပြတဲ့ tool တွေ၊ service တွေက "ဒီ program က ဘယ် user ရဲ့
  session ထဲကလဲ" ခွဲချင်ရင် သုံးတယ်။ ကိုယ့် process ရဲ့ session သိချင်ရင်
  GetCurrentProcessId() နဲ့ တွဲသုံးတယ်။
related: [WTSGetActiveConsoleSessionId, GetCurrentProcessId, OpenProcess]
pitfalls:
  - "PID မရှိတော့ရင် (process ပိတ်သွားပြီဆိုရင်) FALSE ပြန်တယ်။ အဖြေမသုံးခင် return value အရင် စစ်ရတယ်။"
keywords: [session, pid, process, session နံပါတ်, process session]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ProcessIdToSessionId(
  DWORD  dwProcessId,
  DWORD *pSessionId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | မေးချင်တဲ့ process ရဲ့ PID နံပါတ် |
| pSessionId | <span class="sal sal-out">[out]</span> | DWORD* | အဖြေ session နံပါတ် ရေးထည့်ပေးမယ့် DWORD variable ရဲ့ လိပ်စာ (`&sid`) |

## Values

| အဖြေ session နံပါတ် | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| `0` | Session 0 — service တွေ run တဲ့ အခန်း။ Vista နောက်ပိုင်း user desktop က ဒီထဲမရှိဘူး |
| `1`, `2`, ... | User login session တွေ။ Console user ဖြစ်နိုင်သလို Remote Desktop user လည်း ဖြစ်နိုင်တယ် |

Console session ဟုတ်/မဟုတ် သိချင်ရင် အဖြေကို
`WTSGetActiveConsoleSessionId()` ရဲ့ အဖြေနဲ့ တိုက်ကြည့်ရတယ်။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ် |
| **Session** | User တစ်ယောက် login ဝင်ထားတဲ့ "အခန်း" တစ်ခု။ တစ်ခန်းချင်းစီမှာ desktop သပ်သပ်ရှိတယ် |
| **Pointer (`*`)** | Variable ကိုယ်တိုင်မဟုတ်၊ အဲဒီ variable ရှိတဲ့ လိပ်စာ။ API က အဲဒီလိပ်စာထဲ အဖြေ ရေးထည့်ပေးတယ် |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ `*pSessionId` ထဲမှာ session နံပါတ်။
ကျရင် `FALSE` — အကြောင်းရင်းကို `GetLastError()` နဲ့ ကြည့်ရတယ်
(PID မရှိတော့တာက အများဆုံးအကြောင်း)။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD sid = 0;
    if (!ProcessIdToSessionId(GetCurrentProcessId(), &sid)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("ကိုယ့် session = %lu\n", sid);
    return 0;
}
```
