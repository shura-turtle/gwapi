---
name: GetProcessTimes
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုရဲ့ အချိန်အချက်အလက်တွေ ပေးတာ — ဘယ်တုန်းက စခဲ့လဲ၊
  CPU အချိန် ဘယ်လောက်သုံးခဲ့လဲ (kernel + user)။
why_use: >-
  Process ဘယ်လောက် CPU စားနေလဲ တိုင်းဖို့၊ Task Manager လို
  monitor tool တွေမှာ သုံးတယ်။
related: [GetCurrentProcess, OpenProcess]
pitfalls:
  - "အချိန်တွေက FILETIME ပုံစံ — 100-nanosecond အကွက်တွေနဲ့ ရေတွက်ထားတာ။ စက္ကန့်လိုချင်ရင် 10,000,000 နဲ့ စား။"
  - "မသေသေးတဲ့ process ဆိုရင် exit time က အဓိပ္ပာယ်မရှိဘူး။"
keywords: [process times, cpu time, filetime]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessTimes(
  HANDLE     hProcess,
  LPFILETIME lpCreationTime,
  LPFILETIME lpExitTime,
  LPFILETIME lpKernelTime,
  LPFILETIME lpUserTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (သို့ LIMITED) လိုတယ် |
| lpCreationTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Process စခဲ့တဲ့ အချိန် |
| lpExitTime | <span class="sal sal-out">[out]</span> | LPFILETIME | ပိတ်သွားတဲ့ အချိန် (မသေသေးရင် အဓိပ္ပာယ်မရှိ) |
| lpKernelTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Kernel mode မှာ သုံးခဲ့တဲ့ CPU အချိန် |
| lpUserTime | <span class="sal sal-out">[out]</span> | LPFILETIME | User mode မှာ သုံးခဲ့တဲ့ CPU အချိန် |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: `PROCESS_QUERY_INFORMATION` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPFILETIME` | FILETIME struct ရဲ့ လိပ်စာ — 1601 ကနေ 100-nanosecond အရေအတွက်နဲ့ အချိန်မှတ်တာ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
FILETIME c, e, k, u;
GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
ULONGLONG cpu = ((ULONGLONG)k.dwHighDateTime << 32 | k.dwLowDateTime)
              + ((ULONGLONG)u.dwHighDateTime << 32 | u.dwLowDateTime);
printf("cpu seconds = %.2f\n", cpu / 10000000.0);
```
