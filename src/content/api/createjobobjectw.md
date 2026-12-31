---
name: CreateJobObjectW
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Job object အသစ်တစ်ခု ဖန်တီးတာ။ Job object ဆိုတာ process အုပ်စုတစ်ခုကို
  တစ်ပေါင်းတည်း ကန့်သတ်/ထိန်းချုပ်ဖို့ Windows ပေးထားတဲ့ ပစ္စည်း။ W က Unicode version။
why_use: >-
  Sandbox၊ container၊ child process အုပ်စု ထိန်းချုပ်တာတွေရဲ့ ပထမအဆင့်။
  Job ဖန်တီး၊ SetInformationJobObject နဲ့ ကန့်သတ်ချက်တွေ သတ်မှတ်၊
  AssignProcessToJobObject နဲ့ process ထည့် — ဒီသုံးဆင့် ပုံမှန်ပဲ။
related: [SetInformationJobObject, AssignProcessToJobObject, OpenJobObjectW, TerminateJobObject]
pitfalls:
  - "နာမည်ပေးထားတဲ့ job က ရှိနေပြီးသားဆိုရင် အသစ်မဖန်တီးဘဲ ရှိပြီးသား job ရဲ့ handle ပြန်ပေးတယ်။ GetLastError က ERROR_ALREADY_EXISTS (183) ဖြစ်နေမယ် — ဒါ ကျရှုံးတာ မဟုတ်ဘူး။"
  - "Job handle အကုန် ပိတ်လိုက်ရင် job ပျောက်သွားတယ်။ JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE သတ်မှတ်ထားရင် အထဲက process တွေပါ အကုန် ပိတ်သွားတယ်။"
keywords: [job object, sandbox, create job, job ဖန်တီး]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateJobObjectW(
  LPSECURITY_ATTRIBUTES lpJobAttributes,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpJobAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ။ ပုံမှန် `NULL` (default security၊ ဆက်မပေး) |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Job ရဲ့ နာမည်။ `NULL` ဆိုရင် နာမည်မဲ့ job — ကိုယ့် program ထဲမှာပဲ သုံးလို့ရတယ်။ နာမည်ပေးထားရင် တခြား program က OpenJobObjectW နဲ့ ဖွင့်လို့ရတယ် |

## Values

**[Job handle မှာ ရတဲ့ JOB_OBJECT_* access rights အကုန်, Standard rights Values →](/gwapi/api/createjobobjectw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `LPCWSTR` | Unicode (wide char) စာသားရဲ့ လိပ်စာ။ ပြောင်းလဲလို့ မရတဲ့ စာသား |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက် struct ရဲ့ လိပ်စာ။ မလိုရင် NULL |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း။ Sandbox နဲ့ container တွေရဲ့ အခြေခံ |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် job handle။ နာမည်တူ job ရှိနေပြီးသားဆိုရင်လည်း handle ပြန်တယ်၊
ဒါပေမယ့် `GetLastError()` က `ERROR_ALREADY_EXISTS` (183) ဖြစ်နေမယ်။
ကျရင် `NULL` — `GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);   /* နာမည်မဲ့ job */
    if (!hJob) { printf("fail: %lu\n", GetLastError()); return 1; }

    /* ဒီနေရာမှာ SetInformationJobObject နဲ့ ကန့်သတ်ချက်သတ်မှတ်၊
       AssignProcessToJobObject နဲ့ process ထည့် */
    printf("job ဖန်တီးပြီး\n");
    CloseHandle(hJob);
    return 0;
}
```
