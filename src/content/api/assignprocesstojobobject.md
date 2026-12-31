---
name: AssignProcessToJobObject
dll: kernel32.dll
header: jobapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုကို job object ထဲ ထည့်လိုက်တာ။ ထည့်ပြီးရင် အဲဒီ process နဲ့
  သူက မွေးတဲ့ child process တွေ အကုန် job ရဲ့ ကန့်သတ်ချက်တွေ အောက်မှာ နေရတယ်။
why_use: >-
  Sandbox ရေးတာ၊ child process အုပ်စုကို တစ်ပေါင်းတည်း ထိန်းတာ/ပိတ်တာ၊
  memory/CPU ကန့်သတ်တာတွေရဲ့ အဓိက အဆင့်။ ပုံမှန် process ကို CREATE_SUSPENDED
  နဲ့ ဖန်တီး၊ job ထဲထည့်၊ ပြီးမှ ResumeThread လုပ်တဲ့ ပုံစံ သုံးတယ်။
related: [CreateJobObjectW, IsProcessInJob, SetInformationJobObject, TerminateJobObject]
pitfalls:
  - "တစ်ခါ job ထဲထည့်ပြီးရင် ပြန်ထုတ်လို့ မရဘူး။ Process ပိတ်မှပဲ ထွက်တယ်။"
  - "Windows 8 မတိုင်ခင်က process တစ်ခုက job တစ်ခုထဲပဲ နေလို့ရတယ်။ Windows 8+ မှာတော့ job အထပ်ထပ် (nested job) ရတယ် — ဒါပေမယ့် အပြင် job ရဲ့ ကန့်သတ်ချက်တွေကိုတော့ ကျော်လို့ မရဘူး။"
  - "Job ရဲ့ အချိန်ကန့်သတ်ချက် ကုန်နေပြီဆိုရင် ထည့်တာကျပြီး process ကိုပါ ပိတ်ပစ်တတ်တယ်။"
keywords: [job object, sandbox, assign, process ထည့်, nested job]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AssignProcessToJobObject(
  HANDLE hJob,
  HANDLE hProcess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hJob | <span class="sal sal-in">[in]</span> | HANDLE | Job ရဲ့ handle။ `JOB_OBJECT_ASSIGN_PROCESS` (`0x0001`) access ပါရမယ် |
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | ထည့်ချင်တဲ့ process ရဲ့ handle။ `PROCESS_SET_QUOTA` (`0x0100`) နဲ့ `PROCESS_TERMINATE` (`0x0001`) နှစ်ခုလုံး ပါရမယ် |

Job ထဲက process တွေ အကုန်လုံးက session တစ်ခုတည်းထဲမှာ ရှိရတယ်။

## Values

### လိုတဲ့ access rights

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | ဘယ် handle မှာလဲ | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|---|
| `JOB_OBJECT_ASSIGN_PROCESS` | `0x0001` | hJob | Job ထဲ process ထည့်ခွင့် |
| `PROCESS_SET_QUOTA` | `0x0100` | hProcess | Process ရဲ့ quota (ကန့်သတ်ချက်) သတ်မှတ်ခွင့် |
| `PROCESS_TERMINATE` | `0x0001` | hProcess | Process ကို အတင်းပိတ်ခွင့် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Job object** | Process အုပ်စုတစ်ခုကို စုပြီး memory/CPU ကန့်သတ်တာ၊ တစ်ပေါင်းတည်း ပိတ်တာတွေ လုပ်ဖို့ Windows ပစ္စည်း |
| **Nested job** | Job ထဲမှာ job နောက်တစ်ခု ထပ်ရှိတာ (Windows 8+)။ အတွင်း job ရဲ့ ကန့်သတ်ချက်က အပြင် job ထက် ပိုတင်းကျပ်လို့ပဲ ရတယ်၊ လျှော့လို့ မရဘူး |
| **Child process** | Process တစ်ခုက ဖန်တီးလိုက်တဲ့ process အသစ်။ Job ထဲက process က မွေးရင် child လည်း job ထဲ အလိုအလျောက် ပါတယ် (breakaway ခွင့်ပြုထားရင်တော့ ခြွင်းချက်) |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` — `GetLastError()` ကြည့်ရတယ်။
အများဆုံးကျတဲ့ အကြောင်း — process က တခြား job ထဲ ရှိနေပြီးသားဖြစ်တာ
(Windows 8 မတိုင်ခင်)၊ access မလုံလောက်တာ။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    HANDLE hJob = CreateJobObjectW(NULL, NULL);
    if (!hJob) { printf("job fail: %lu\n", GetLastError()); return 1; }

    STARTUPINFOW si = { sizeof(si) };
    PROCESS_INFORMATION pi;
    /* ရပ်ထားတဲ့ အခြေအနေနဲ့ ဖန်တီး၊ job ထဲထည့်၊ ပြီးမှ စခိုင်း */
    if (!CreateProcessW(L"C:\\Windows\\System32\\notepad.exe", NULL,
                        NULL, NULL, FALSE, CREATE_SUSPENDED,
                        NULL, NULL, &si, &pi)) {
        printf("create fail: %lu\n", GetLastError());
        return 1;
    }
    if (!AssignProcessToJobObject(hJob, pi.hProcess))
        printf("assign fail: %lu\n", GetLastError());
    ResumeThread(pi.hThread);

    CloseHandle(pi.hThread);
    CloseHandle(pi.hProcess);
    CloseHandle(hJob);
    return 0;
}
```
