---
name: QueryWorkingSet
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုရဲ့ working set — အခု physical RAM ထဲမှာ တကယ်ရှိနေတဲ့ page
  တွေ — စာရင်းကို ပေးတာ။ Page တစ်ခုချင်းစီအတွက် လိပ်စာနဲ့ protection/share
  အချက်တွေ ရတယ်။ Windows 7 ကစပြီး kernel32.dll ထဲမှာ K32QueryWorkingSet
  ဆိုတဲ့ နာမည်နဲ့လည်း ရှိတယ်။
why_use: >-
  Process တစ်ခု RAM ဘယ်လောက် တကယ်သုံးနေလဲ၊ private page ဘယ်လောက်၊ shared
  page ဘယ်လောက်လဲ အသေးစိတ် တိုင်းချင်တဲ့ tool တွေမှာ သုံးတယ်။
  အကြမ်းဖျင်းပဲ လိုရင် GetProcessMemoryInfo က ပိုလွယ်တယ်။
related: [GetProcessMemoryInfo, EmptyWorkingSet, EnumProcesses, OpenProcess]
pitfalls:
  - "Buffer အရွယ်အစား ကြိုမသိနိုင်ဘူး — သေးရင် FALSE + ERROR_BAD_LENGTH (24) ကျပြီး NumberOfEntries မှာ လိုတဲ့ အရေအတွက် ရေးပေးထားတယ်။ အဲဒါကို အခြေခံပြီး buffer ကြီးယူ၊ loop နဲ့ ထပ်ခေါ်ရတယ်။"
  - "cb က byte အရေအတွက်။ လိုတဲ့ အရွယ်က sizeof(PSAPI_WORKING_SET_INFORMATION) + NumberOfEntries * sizeof(PSAPI_WORKING_SET_BLOCK) နီးပါး။"
  - "Process handle မှာ PROCESS_QUERY_INFORMATION နဲ့ PROCESS_VM_READ access လိုတယ်။"
  - "Working set က အချိန်တိုင်း ပြောင်းနေတယ် — ရလာတဲ့ စာရင်းက ခေါ်တဲ့ အခိုက်အတန့်ရဲ့ ပုံရိပ်ပဲ။"
keywords: [working set, K32QueryWorkingSet, RAM page, resident page]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL QueryWorkingSet(
  HANDLE hProcess,
  PVOID  pv,
  DWORD  cb
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | ကြည့်ချင်တဲ့ process ရဲ့ handle။ ရတဲ့နေရာ: `OpenProcess` |
| pv | <span class="sal sal-out">[out]</span> | PVOID | `PSAPI_WORKING_SET_INFORMATION` ပုံစံနဲ့ အဖြေ လက်ခံမယ့် buffer |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (byte) |

## Values

**[WorkingSetInfo block ရဲ့ bit တွေ (Protection, ShareCount, Shared, VirtualPage) နဲ့ ERROR_BAD_LENGTH Values →](/gwapi/api/queryworkingset/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: `OpenProcess`။ လိုတဲ့ access: `PROCESS_QUERY_INFORMATION | PROCESS_VM_READ`။
- သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `PVOID` | ဘယ် type data ကိုမဆို ညွှန်းနိုင်တဲ့ pointer |
| **Working set** | Process တစ်ခုရဲ့ page တွေထဲက အခု physical RAM ထဲမှာ တကယ်ရှိနေတဲ့ အပိုင်း |
| **Page** | Memory ကို 4 KB အပိုင်းလေးတွေ ခွဲထားတဲ့ တစ်ပိုင်း။ Windows က page အလိုက် RAM ထဲ ထည့်/ထုတ် လုပ်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ buffer ထဲမှာ `NumberOfEntries` နဲ့ page block တွေ ရတယ်။ ကျရင် `FALSE` + `GetLastError()` — buffer သေးရင် `ERROR_BAD_LENGTH` (24) ဖြစ်ပြီး `NumberOfEntries` မှာ လိုတဲ့ အရေအတွက် ပါလာတယ်။

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "psapi.lib")

DWORD cb = sizeof(PSAPI_WORKING_SET_INFORMATION)
         + 8192 * sizeof(PSAPI_WORKING_SET_BLOCK);
PSAPI_WORKING_SET_INFORMATION *wsi = NULL;
for (;;) {
    wsi = (PSAPI_WORKING_SET_INFORMATION*)malloc(cb);
    if (QueryWorkingSet(hProcess, wsi, cb)) break;
    if (GetLastError() != ERROR_BAD_LENGTH) return 1;
    cb = sizeof(PSAPI_WORKING_SET_INFORMATION)
       + (DWORD)(wsi->NumberOfEntries * 2)
         * sizeof(PSAPI_WORKING_SET_BLOCK);
    free(wsi);
}
printf("resident pages: %llu\n",
       (unsigned long long)wsi->NumberOfEntries);
free(wsi);
```

## Malicious usage

**Attacker view** — ကိုယ်တိုင်က တိုက်ခိုက်တဲ့ API မဟုတ်ပေမယ့် process memory ကို အသေးစိတ် စစ်တဲ့ tool တွေ (ရော malware ရဲ့ ကိုယ့်ကိုယ်ကို စစ်တဲ့ အဆင့်တွေမှာပါ) တွေ့ရတယ် — ဥပမာ inject လုပ်ထားတဲ့ page တွေ ရှိမရှိ၊ dump မလုပ်ခင် memory အခြေအနေ ဘယ်လိုလဲ ကြည့်တာ။

**Defender view** — သီးသန့် event log မရှိဘူး။ တခြား process ကို `PROCESS_VM_READ` နဲ့ ဖွင့်တာ (Sysmon Event ID 10) နဲ့ တွဲကြည့်ပါ။

Defense — တခြား process ကို VM_READ နဲ့ ဖွင့်တဲ့ program တွေကို EDR မှာ စောင့်ကြည့်ထားပါ။
