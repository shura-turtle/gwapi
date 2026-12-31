---
name: GetSystemInfo
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်ရဲ့ အခြေခံအချက်အလက်တွေ ပေးတာ — CPU အမျိုးအစား၊ core အရေအတွက်၊
  page size စတာတွေ SYSTEM_INFO struct ထဲ ဖြည့်ပေးတယ်။
why_use: >-
  Memory ကို page အလိုက် ကိုင်ရမယ့်အခါ page size သိဖို့၊ thread
  ဘယ်နှခု ဖွင့်သင့်လဲ ဆုံးဖြတ်ဖို့ core အရေအတွက် သိဖို့ သုံးတယ်။
related: [GetNativeSystemInfo, GlobalMemoryStatusEx, IsWow64Process]
pitfalls:
  - "32-bit program ကို 64-bit Windows မှာ run ရင် (WOW64) ဒီ API က 32-bit CPU လို့ပဲ လိမ်ပြောတယ်။ စက်အစစ်ကို သိချင်ရင် GetNativeSystemInfo သုံး။"
  - "dwNumberOfProcessors က logical processor အရေအတွက် (hyper-threading အပါအဝင်)၊ physical core အရေအတွက် မဟုတ်ဘူး။"
keywords: [system info, cpu, page size, core, စက်အချက်အလက်]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetSystemInfo(
  LPSYSTEM_INFO lpSystemInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemInfo | <span class="sal sal-out">[out]</span> | LPSYSTEM_INFO | အချက်အလက် လက်ခံမယ့် `SYSTEM_INFO` struct ရဲ့ လိပ်စာ |

အရေးကြီးတဲ့ field တွေ — `wProcessorArchitecture` (CPU အမျိုးအစား၊ ဥပမာ `PROCESSOR_ARCHITECTURE_AMD64` = 9), `dwPageSize` (ပုံမှန် 4096), `dwAllocationGranularity` (ပုံမှန် 65536), `dwNumberOfProcessors` (logical core အရေအတွက်), `lpMinimumApplicationAddress` / `lpMaximumApplicationAddress` (သုံးလို့ရတဲ့ address အပိုင်းအခြား)။

## Values

**[wProcessorArchitecture Values →](/gwapi/api/getsysteminfo/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

ဘာမှ ပြန်မပေးဘူး (`VOID`)။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
SYSTEM_INFO si;
GetSystemInfo(&si);
printf("arch=%u cores=%lu page=%lu\n",
       si.wProcessorArchitecture,
       si.dwNumberOfProcessors, si.dwPageSize);
```
