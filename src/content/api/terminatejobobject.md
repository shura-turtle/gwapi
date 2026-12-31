---
name: TerminateJobObject
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Job object ထဲက process အကုန်လုံးကို တစ်ခါတည်း အတင်းပိတ်ပစ်တာ။
  Child process တွေ အကုန်ပါဝင်တယ်။
why_use: >-
  Child process အုပ်စုတစ်ခုလုံးကို သေချာပိတ်ချင်ရင် သုံးတယ်။ Parent ကို
  ပိတ်ရုံနဲ့ child တွေ ကျန်ခဲ့တတ်တဲ့ ပြဿနာကို job နဲ့ ဖြေရှင်းတဲ့ နည်းလမ်း။
related: [CreateJobObjectW, AssignProcessToJobObject, TerminateProcess]
pitfalls:
  - "ပိတ်တာက အတင်းပိတ်တာ — process တွေက သန့်ရှင်းရေး (ဖိုင်ပိတ်၊ data သိမ်း) လုပ်ချိန် မရဘူး။ ပုံမှန် ပိတ်ခိုင်းလို့ရရင် အဲဒါ အရင် လုပ်သင့်တယ်။"
  - "ဒီ API အောင်မြင်တာနဲ့ process တွေ တကယ်ပိတ်ပြီးပြီလို့ မဆိုလိုဘူး — ပိတ်ဖို့ အမိန့်ပေးလိုက်တာပဲ။ သေချာချင်ရင် process handle တွေကို WaitForSingleObject နဲ့ စောင့်ရတယ်။"
keywords: [job object, terminate, kill, process ပိတ်, အုပ်စုလိုက် ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateJobObject(
  HANDLE hJob,
  UINT   uExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Job ရဲ့ handle။ `JOB_OBJECT_TERMINATE` (`0x0008`) access ပါရမယ် |
| uExitCode | <span class="sal sal-in">[in]</span> | UINT | ပိတ်ခံရတဲ့ process တွေရဲ့ exit code အဖြစ် ထားမယ့် တန်ဖိုး။ ကိုယ်ကြိုက်တာ ရွေးလို့ရတယ် (ဥပမာ 1) |

## Values

### လိုတဲ့ access rights

| Name | Hex | Meaning |
|---|---|---|
| `JOB_OBJECT_TERMINATE` | `0x0008` | Job ထဲက process အကုန် ပိတ်ခွင့် |

Job ကို ကိုယ်တိုင် ဖန်တီးထားရင် handle မှာ access အကုန် ပါပြီးသား။
နာမည်နဲ့ ပြန်ဖွင့်ထားရင် (OpenJobObjectW) ဒီ access တောင်းထားဖို့ လိုတယ်။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| `UINT` | 32-bit အပေါင်းကိန်း။ DWORD နဲ့ အရွယ်အစား အတူတူပဲ |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း |
| **Exit code** | Program ပိတ်သွားတဲ့အခါ ကျန်ခဲ့တဲ့ နံပါတ်။ 0 ဆိုရင် ပုံမှန် ပြီးဆုံးတာ၊ တခြားနံပါတ်ဆိုရင် တစ်ခုခု ဖြစ်ခဲ့တာ |

## Return value

အောင်မြင်ရင် `TRUE` (ပိတ်ဖို့ အမိန့်ပေးပြီး)။ ကျရင် `FALSE` —
`GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    /* ဒီနေရာမှာ process တွေ job ထဲထည့်ထားတယ်လို့ ယူဆ */
    if (!TerminateJobObject(hJob, 1))
        printf("terminate fail: %lu\n", GetLastError());
    else
        printf("job ထဲက process အကုန် ပိတ်ခိုင်းပြီး\n");

    CloseHandle(hJob);
    return 0;
}
```
