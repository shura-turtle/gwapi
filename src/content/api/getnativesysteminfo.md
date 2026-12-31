---
name: GetNativeSystemInfo
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  GetSystemInfo နဲ့ အတူတူပဲ၊ ဒါပေမဲ့ WOW64 အောက်မှာတောင် စက်အစစ်ရဲ့
  အချက်အလက်ကို ပေးတယ်။ 32-bit program က 64-bit Windows မှာ run နေရင်
  CPU က AMD64 လို့ အမှန်အတိုင်း ပြန်တယ်။
why_use: >-
  ကိုယ့် program က 32-bit ဖြစ်နေပေမဲ့ Windows က 64-bit ဟုတ်မဟုတ်
  သိချင်တဲ့အခါ၊ installer က ဘယ် version တင်ရမလဲ ဆုံးဖြတ်တဲ့အခါ သုံးတယ်။
related: [GetSystemInfo, IsWow64Process]
pitfalls:
  - "ကိုယ့် process ကိုယ်တိုင် WOW64 အောက်မှာ ရှိမရှိ သိချင်တာဆိုရင် IsWow64Process က တိုက်ရိုက်အဖြေပေးတယ်။ ဒီ API က စက်အကြောင်း ပြောတာ။"
keywords: [native system info, wow64, 64-bit စစ်, စက်အစစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetNativeSystemInfo(
  LPSYSTEM_INFO lpSystemInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemInfo | <span class="sal sal-out">[out]</span> | LPSYSTEM_INFO | အချက်အလက် လက်ခံမယ့် `SYSTEM_INFO` struct ရဲ့ လိပ်စာ |

Field တွေက `GetSystemInfo` နဲ့ အတူတူပဲ။ ကွာတာက `wProcessorArchitecture` လို field တွေမှာ emulated တန်ဖိုး မဟုတ်ဘဲ native (အစစ်) တန်ဖိုး ရတာ။

## Values

**[wProcessorArchitecture Values →](/gwapi/api/getnativesysteminfo/values/)**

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
GetNativeSystemInfo(&si);
if (si.wProcessorArchitecture == PROCESSOR_ARCHITECTURE_AMD64)
    printf("64-bit Windows\n");
else
    printf("arch = %u\n", si.wProcessorArchitecture);
```
