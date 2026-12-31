---
name: QueryInformationJobObject
dll: kernel32.dll
header: jobapi2.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Job object ရဲ့ ကန့်သတ်ချက်တွေ၊ စာရင်းအင်းတွေ (CPU အချိန်၊ process စာရင်း
  စသည်) ပြန်မေးတာ။ ဘယ်အမျိုးအစား မေးမလဲ ဆိုတာကို information class နဲ့ ရွေးရတယ်။
why_use: >-
  Job ထဲက process အုပ်စု CPU/memory ဘယ်လောက် သုံးပြီးပြီလဲ၊ process
  ဘယ်နှခု ကျန်သေးလဲ၊ သတ်မှတ်ထားတဲ့ ကန့်သတ်ချက်တွေ ဘာတွေလဲ စစ်ချင်ရင် သုံးတယ်။
related: [SetInformationJobObject, CreateJobObjectW, IsProcessInJob]
pitfalls:
  - "JobObjectBasicProcessIdList အတွက် buffer က process အရေအတွက်ပေါ် မူတည်ပြီး ကြီးရတယ်။ သေးရင် FALSE + ERROR_MORE_DATA (234) ပြန်တယ် — buffer ကြီးကြီး ပေးထား ဒါမှမဟုတ် ကြီးပြီး ပြန်ခေါ်ရတယ်။"
  - "hJob ကို NULL ပေးရင် ကိုယ့် process ရှိနေတဲ့ job ကို မေးတာ ဖြစ်တယ်။ ကိုယ်က job ထဲမရှိရင် ကျတယ်။"
keywords: [job object, query, accounting, စာရင်းအင်း, process စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryInformationJobObject(
  HANDLE             hJob,
  JOBOBJECTINFOCLASS JobObjectInformationClass,
  LPVOID             lpJobObjectInformation,
  DWORD              cbJobObjectInformationLength,
  LPDWORD            lpReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Job ရဲ့ handle။ `JOB_OBJECT_QUERY` (`0x0004`) access ပါရမယ်။ `NULL` ဆိုရင် ကိုယ့် process ရှိနေတဲ့ job ကို မေးတာ |
| JobObjectInformationClass | <span class="sal sal-in">[in]</span> | JOBOBJECTINFOCLASS | ဘယ်အမျိုးအစား မေးမလဲ ရွေးတာ။ အောက်က enum table ကြည့် |
| lpJobObjectInformation | <span class="sal sal-out">[out]</span> | LPVOID | အဖြေ ရေးထည့်ပေးမယ့် struct/buffer ရဲ့ လိပ်စာ။ Class အလိုက် struct အမျိုးအစား ကွာတယ် |
| cbJobObjectInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer ရဲ့ အရွယ်အစား — `sizeof(...)` ပဲ ပေးရတယ် |
| lpReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | တကယ် ရေးထည့်လိုက်တဲ့ byte အရေအတွက် ပြန်ပေးမယ့် variable ရဲ့ လိပ်စာ။ မလိုရင် `NULL` |

## Values

**[JOBOBJECTINFOCLASS enum, JOBOBJECT_BASIC_ACCOUNTING_INFORMATION field များ, JOBOBJECT_BASIC_PROCESS_ID_LIST field များ Values →](/gwapi/api/queryinformationjobobject/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း |
| **Information class** | "ဘယ်အမျိုးအစား အချက်အလက်လဲ" ရွေးပေးတဲ့ နံပါတ်။ Class အလိုက် ပေးရတဲ့ struct ကွာတယ် |
| **Accounting** | စာရင်းအင်း — CPU အချိန်၊ I/O ပမာဏ စတာတွေ မှတ်ထားတဲ့ ကိန်းဂဏန်းတွေ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ buffer ထဲမှာ အဖြေ။ ကျရင် `FALSE` —
`GetLastError()` ကြည့်ရတယ်။ Buffer သေးရင် `ERROR_MORE_DATA` (234)။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    JOBOBJECT_BASIC_ACCOUNTING_INFORMATION acct;
    if (!QueryInformationJobObject(hJob,
                                   JobObjectBasicAccountingInformation,
                                   &acct, sizeof(acct), NULL)) {
        printf("query fail: %lu\n", GetLastError());
        return 1;
    }
    printf("active process = %lu, စုစုပေါင်း = %lu\n",
           acct.ActiveProcesses, acct.TotalProcesses);

    CloseHandle(hJob);
    return 0;
}
```
