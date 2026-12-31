---
name: GetProcessMemoryInfo
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခု memory ဘယ်လောက် သုံးနေလဲ ဆိုတဲ့ ကိန်းဂဏန်းတွေကို
  PROCESS_MEMORY_COUNTERS_EX struct နဲ့ ယူတာ။ Working set၊ private usage စသည် ပါတယ်။
why_use: >-
  Memory leak ရှာတာ၊ Task Manager လို tool ရေးတာ၊ program က memory
  အများကြီး စားနေလား စောင့်ကြည့်တာတွေမှာ သုံးတယ်။
related: [OpenProcess, GetProcessHandleCount, GetGuiResources]
pitfalls:
  - "Struct ရဲ့ cb field ထဲ sizeof(PROCESS_MEMORY_COUNTERS_EX) အရင် ထည့်ထားရတယ်။ cb parameter မှာလည်း အဲဒီအရွယ်အစားပဲ ပေးရတယ်။"
  - "WorkingSetSize က RAM ပေါ်မှာ တကယ်ရှိနေတဲ့ အပိုင်း၊ PrivateUsage က commit လုပ်ထားတဲ့ ကိုယ်ပိုင် memory — နှစ်ခု မတူဘူး။ Leak ရှာရင် PrivateUsage ကို ကြည့်တာ ပိုမှန်တယ်။"
keywords: [memory, working set, private usage, psapi, memory သုံးစွဲမှု]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessMemoryInfo(
  HANDLE                   Process,
  PPROCESS_MEMORY_COUNTERS ppsmemCounters,
  DWORD                    cb
);
```

Link လုပ်ရင် `psapi.lib` လိုတယ်။ `PROCESS_MEMORY_COUNTERS_EX` သုံးချင်ရင်
struct ကို cast လုပ်ပြီး ပေးရတယ် (အောက်က example ကြည့်)။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Process | <span class="sal sal-in">[in]</span> | HANDLE | Process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) နဲ့ `PROCESS_VM_READ` (`0x0010`) ပါရမယ် |
| ppsmemCounters | <span class="sal sal-out">[out]</span> | PPROCESS_MEMORY_COUNTERS | အဖြေ ရေးထည့်ပေးမယ့် struct ရဲ့ လိပ်စာ။ `PROCESS_MEMORY_COUNTERS` ဒါမှမဟုတ် ပိုစုံတဲ့ `PROCESS_MEMORY_COUNTERS_EX` |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Struct ရဲ့ အရွယ်အစား — `sizeof(...)` ပဲ ပေးရတယ် |

## Values

**[PROCESS_MEMORY_COUNTERS_EX struct ရဲ့ field များ, Process handle မှာ လိုတဲ့ access rights Values →](/gwapi/api/getprocessmemoryinfo/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| `SIZE_T` | အရွယ်အစား ပြတဲ့ ကိန်း။ 64-bit program မှာ 64-bit၊ 32-bit မှာ 32-bit |
| **Working set** | Process ရဲ့ memory ထဲက RAM ပေါ်မှာ တကယ် တင်ထားတဲ့ အပိုင်း |
| **Commit charge** | Windows က ဒီ process အတွက် "နေရာ အာမခံထားတယ်" လို့ မှတ်ထားတဲ့ ကိုယ်ပိုင် memory ပမာဏ။ RAM ပေါ်မှာလည်း ရှိနိုင်တယ်၊ pagefile ထဲလည်း ရောက်နေနိုင်တယ် |
| **Page fault** | လိုတဲ့ memory page က RAM ထဲမှာ မရှိလို့ Windows က ပြန်တင်ပေးရတဲ့ ဖြစ်ရပ် |
| **Pool** | Kernel (Windows အတွင်းပိုင်း) က သုံးတဲ့ memory သိုလှောင်ရာ။ Paged = disk ပေါ် ချနိုင်တယ်၊ nonpaged = RAM ပေါ်မှာ အမြဲနေတယ် |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ struct ထဲမှာ အဖြေ။ ကျရင် `FALSE` —
`GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    PROCESS_MEMORY_COUNTERS_EX pmc;
    pmc.cb = sizeof(pmc);
    if (!GetProcessMemoryInfo(GetCurrentProcess(),
                              (PPROCESS_MEMORY_COUNTERS)&pmc, sizeof(pmc))) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("working set = %zu KB\n", pmc.WorkingSetSize / 1024);
    printf("private     = %zu KB\n", pmc.PrivateUsage / 1024);
    printf("page faults = %lu\n", pmc.PageFaultCount);
    return 0;
}
```
