---
name: IsProcessInJob
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခု job object ထဲမှာ ရှိနေလား စစ်တာ။ Job object ဆိုတာ process
  အုပ်စုတစ်ခုကို တစ်ပေါင်းတည်း ကန့်သတ်/ထိန်းချုပ်ဖို့ Windows ပေးထားတဲ့ ပစ္စည်း။
why_use: >-
  ကိုယ့် program က sandbox/container ထဲမှာ run နေလား၊ ဒါမှမဟုတ် process
  တစ်ခုကို job ထဲ ထည့်ခင် အရင် ရှိနေပြီးသားလား စစ်ချင်ရင် သုံးတယ်။
related: [CreateJobObjectW, AssignProcessToJobObject, QueryInformationJobObject]
pitfalls:
  - "Return value က 'အောင်မြင်/ကျရှုံး' ပဲ ပြောတာ။ 'job ထဲရှိတယ်' ဆိုတဲ့ အဖြေက Result variable ထဲမှာမှ ရှိတယ် — နှစ်ခု မရောနဲ့။"
keywords: [job object, sandbox, process, job ထဲရှိလား]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsProcessInJob(
  HANDLE ProcessHandle,
  HANDLE JobHandle,
  PBOOL  Result
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | စစ်ချင်တဲ့ process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access ပါရမယ် |
| JobHandle | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | စစ်ချင်တဲ့ job ရဲ့ handle (`JOB_OBJECT_QUERY` `0x0004` access လိုတယ်)။ `NULL` ပေးရင် "ဘယ် job ထဲမှာမဆို ရှိနေလား" လို့ မေးတာ ဖြစ်တယ် |
| Result | <span class="sal sal-in">[in]</span> | PBOOL | အဖြေ ရေးထည့်ပေးမယ့် BOOL variable ရဲ့ လိပ်စာ။ Job ထဲရှိရင် `TRUE`၊ မရှိရင် `FALSE` |

## Values

### JobHandle ပေးပုံ နှစ်မျိုး

| ပေးတဲ့ တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| Job handle အစစ် | "ဒီ job အတိအကျထဲမှာ ရှိနေလား" လို့ စစ်တာ |
| `NULL` (`0`) | "ဘယ် job ထဲမှာမဆို ရှိနေလား" လို့ စစ်တာ။ Sandbox ထဲရောက်နေလား သိချင်ရင် ဒါသုံးတယ် |

### လိုတဲ့ access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် မေးခွင့် (ဒါမှမဟုတ် limited `0x1000`) |
| `JOB_OBJECT_QUERY` | `0x0004` | Job အချက်အလက် မေးခွင့်။ JobHandle က NULL မဟုတ်ရင် လိုတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = မှန်၊ `FALSE` = မှား |
| `PBOOL` | BOOL variable ရဲ့ လိပ်စာ။ API က အဲဒီထဲ အဖြေ ရေးထည့်ပေးတယ် |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း။ Sandbox နဲ့ container တွေရဲ့ အခြေခံ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

စစ်တာ အောင်မြင်ရင် `TRUE` — ဒါပေမယ့် ဒါက "job ထဲရှိတယ်" လို့ မဆိုလိုဘူး။
အဖြေအစစ်က `*Result` ထဲမှာ။ ကျရင် `FALSE` — `GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    BOOL inJob = FALSE;
    if (!IsProcessInJob(GetCurrentProcess(), NULL, &inJob)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf(inJob ? "job တစ်ခုခုထဲမှာ ရှိနေတယ်\n"
                 : "job ထဲမှာ မရှိဘူး\n");
    return 0;
}
```
