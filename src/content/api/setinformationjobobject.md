---
name: SetInformationJobObject
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Job object ရဲ့ ကန့်သတ်ချက်တွေ (memory၊ CPU၊ process အရေအတွက်၊ UI ကန့်သတ်ချက်
  စသည်) သတ်မှတ်တာ။ ဘယ်အမျိုးအစား သတ်မှတ်မလဲ ဆိုတာကို information class နဲ့ ရွေးရတယ်။
why_use: >-
  Sandbox/container ရဲ့ နှလုံးသား — "ဒီ process အုပ်စု memory ဒီလောက်ထက်ပို
  မသုံးရ၊ process ဒီလောက်ထက် ပိုမမွေးရ၊ job ပိတ်ရင် အကုန်သေစေ" ဆိုတာတွေ
  ဒီ API နဲ့ သတ်မှတ်တယ်။
related: [CreateJobObjectW, QueryInformationJobObject, AssignProcessToJobObject]
pitfalls:
  - "Information class နဲ့ struct အတွဲ မှန်ရမယ်။ ဥပမာ JobObjectExtendedLimitInformation ဆိုရင် JOBOBJECT_EXTENDED_LIMIT_INFORMATION struct ပေးရတယ် — မှားပေးရင် FALSE ပြန်တယ်။"
  - "JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE၊ PROCESS_MEMORY၊ JOB_MEMORY၊ BREAKAWAY_OK စတာတွေက basic limit struct နဲ့ မရဘူး — extended limit struct လိုတယ်။"
  - "LimitFlags မှာ flag မထည့်ထားရင် အဲဒီ field ကို Windows က လျစ်လျူရှုတယ်။ တန်ဖိုးဖြည့်ရုံနဲ့ မလုံလောက်ဘူး — flag ပါ ထည့်ရတယ်။"
keywords: [job object, limit, sandbox, ကန့်သတ်ချက်, kill on job close]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetInformationJobObject(
  HANDLE             hJob,
  JOBOBJECTINFOCLASS JobObjectInformationClass,
  LPVOID             lpJobObjectInformation,
  DWORD              cbJobObjectInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Job ရဲ့ handle။ `JOB_OBJECT_SET_ATTRIBUTES` (`0x0002`) access ပါရမယ် |
| JobObjectInformationClass | <span class="sal sal-in">[in]</span> | JOBOBJECTINFOCLASS | ဘယ်အမျိုးအစား သတ်မှတ်မလဲ ရွေးတာ။ အောက်က enum table ကြည့် |
| lpJobObjectInformation | <span class="sal sal-in">[in]</span> | LPVOID | သတ်မှတ်ချက်တွေ ဖြည့်ထားတဲ့ struct ရဲ့ လိပ်စာ။ Class အလိုက် struct အမျိုးအစား ကွာတယ် |
| cbJobObjectInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Struct ရဲ့ အရွယ်အစား — `sizeof(...)` ပဲ ပေးရတယ် |

## Values

**[JOBOBJECTINFOCLASS enum, JOB_OBJECT_LIMIT_*, JOB_OBJECT_UILIMIT_*, EndOfJobTimeAction Values →](/gwapi/api/setinformationjobobject/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း |
| **Information class** | "ဘယ်အမျိုးအစား အချက်အလက်လဲ" ရွေးပေးတဲ့ နံပါတ်။ Class အလိုက် ပေးရတဲ့ struct ကွာတယ် |
| **LimitFlags** | ဘယ်ကန့်သတ်ချက်တွေ အသက်ဝင်မလဲ ရွေးတဲ့ flag အစုံ။ Flag မပါရင် field ကို လျစ်လျူရှုတယ် |
| **Commit memory** | Windows က process အတွက် အာမခံထားတဲ့ ကိုယ်ပိုင် memory ပမာဏ |
| **Completion port** | ဖြစ်ရပ်တွေ အကြောင်းကြားစာ ပို့ပေးတဲ့ Windows စာတိုက်ပုံး လိုပစ္စည်း |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` — `GetLastError()` ကြည့်ရတယ်။
Class/struct အတွဲမှားတာ၊ access မလုံလောက်တာ အများဆုံးအကြောင်း။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_EXTENDED_LIMIT_INFORMATION info = { 0 };
    /* job handle ပိတ်ရင် အထဲက process အကုန် သေစေ +
       process အများဆုံး 4 ခုပဲ ရှိစေ */
    info.BasicLimitInformation.LimitFlags =
        JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE |
        JOB_OBJECT_LIMIT_ACTIVE_PROCESS;
    info.BasicLimitInformation.ActiveProcessLimit = 4;

    if (!SetInformationJobObject(hJob, JobObjectExtendedLimitInformation,
                                 &info, sizeof(info)))
        printf("set fail: %lu\n", GetLastError());

    /* ဒီနေရာမှာ AssignProcessToJobObject နဲ့ process ထည့် */
    CloseHandle(hJob);   /* KILL_ON_JOB_CLOSE ကြောင့် အထဲကဟာတွေ သေမယ် */
    return 0;
}
```
