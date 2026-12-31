---
name: OpenJobObjectW
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  နာမည်ပေးထားတဲ့ job object တစ်ခုကို နာမည်နဲ့ ပြန်ဖွင့်ပြီး handle ယူတာ။
  တခြား program က ဖန်တီးထားတဲ့ job ကိုလည်း ဖွင့်လို့ရတယ်။ W က Unicode version။
why_use: >-
  Program နှစ်ခုကြား job တစ်ခုတည်းကို မျှသုံးချင်ရင် သုံးတယ် — တစ်ခုက
  နာမည်နဲ့ ဖန်တီး၊ နောက်တစ်ခုက နာမည်နဲ့ ပြန်ဖွင့်ပြီး process ထည့်တာ/
  အချက်အလက် မေးတာ လုပ်တယ်။
related: [CreateJobObjectW, AssignProcessToJobObject, QueryInformationJobObject]
pitfalls:
  - "နာမည်မဲ့ job ကို ဒီ API နဲ့ ဖွင့်လို့ မရဘူး — CreateJobObjectW မှာ နာမည်ပေးထားမှပဲ ရတယ်။"
  - "လိုတဲ့ access ပဲ တောင်းပါ။ JOB_OBJECT_ALL_ACCESS တောင်းရင် ကျဖို့ ပိုများတယ်။"
keywords: [job object, open job, named job, job ဖွင့်, နာမည်နဲ့ ဖွင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenJobObjectW(
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  LPCWSTR lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ခွင့်တောင်းလဲ။ အောက်က JOB_OBJECT_* table ကြည့်။ `\|` နဲ့ တွဲတောင်းလို့ရတယ် |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | ကိုယ် spawn လုပ်မယ့် child process ကို ဒီ handle ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်ချင်တဲ့ job ရဲ့ နာမည်။ CreateJobObjectW မှာ ပေးခဲ့တဲ့ နာမည်အတိအကျ |

## Values

**[dwDesiredAccess, Standard rights Values →](/gwapi/api/openjobobjectw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = မှန်၊ `FALSE` = မှား |
| `LPCWSTR` | Unicode (wide char) စာသားရဲ့ လိပ်စာ။ ပြောင်းလဲလို့ မရတဲ့ စာသား |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အောင်မြင်ရင် job handle။ ကျရင် `NULL` — `GetLastError()` ကြည့်ရတယ်။
နာမည်နဲ့ job မရှိရင် `ERROR_FILE_NOT_FOUND` (2)၊ access မပေးရင်
`ERROR_ACCESS_DENIED` (5)။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    /* တခြား program က "MyJob" နာမည်နဲ့ ဖန်တီးထားတယ်လို့ ယူဆ */
    HANDLE hJob = OpenJobObjectW(JOB_OBJECT_QUERY, FALSE, L"MyJob");
    if (!hJob) { printf("open fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_BASIC_ACCOUNTING_INFORMATION acct;
    if (QueryInformationJobObject(hJob,
                                  JobObjectBasicAccountingInformation,
                                  &acct, sizeof(acct), NULL))
        printf("active process = %lu\n", acct.ActiveProcesses);

    CloseHandle(hJob);
    return 0;
}
```
