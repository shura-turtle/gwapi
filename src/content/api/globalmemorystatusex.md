---
name: GlobalMemoryStatusEx
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်မှာ RAM ဘယ်လောက်ရှိလဲ၊ ဘယ်လောက် လွတ်နေလဲ ဆိုတာ
  MEMORYSTATUSEX struct ထဲ ဖြည့်ပေးတာ။
why_use: >-
  Memory အများကြီး သုံးမယ့် program က မစခင် RAM လောက်ရဲ့လား စစ်ဖို့၊
  system monitor လို program တွေမှာ RAM သုံးနှုန်း ပြဖို့ သုံးတယ်။
related: [GetSystemInfo]
pitfalls:
  - "မခေါ်ခင် dwLength ကို sizeof(MEMORYSTATUSEX) လို့ အရင် သတ်မှတ်ရတယ်။ မေ့ရင် API ကျတယ်။"
  - "32-bit program မှာ ullTotalVirtual က ကိုယ့် address space (~2GB) ပဲ ပြတယ်၊ စက်ရဲ့ RAM အကုန် မဟုတ်ဘူး။ RAM အစစ်က ullTotalPhys။"
  - "ဒါက ခေါ်တဲ့အချိန် တစ်ချက်စာ ပုံရိပ်ပဲ။ ချက်ချင်း ပြောင်းသွားနိုင်လို့ ဆုံးဖြတ်ချက်အတိအကျ မချနဲ့။"
keywords: [memory, ram, memory status, ram စစ်, မှတ်ဉာဏ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GlobalMemoryStatusEx(
  LPMEMORYSTATUSEX lpBuffer
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpBuffer | LPMEMORYSTATUSEX | အချက်အလက် လက်ခံမယ့် struct ရဲ့ လိပ်စာ။ မခေါ်ခင် `dwLength = sizeof(MEMORYSTATUSEX)` လုပ်ထားရမယ် |

အရေးကြီးတဲ့ field တွေ — `dwMemoryLoad` (RAM သုံးနှုန်း ရာခိုင်နှုန်း 0–100), `ullTotalPhys` (RAM စုစုပေါင်း byte), `ullAvailPhys` (လွတ်နေတဲ့ RAM), `ullTotalPageFile` / `ullAvailPageFile`, `ullTotalVirtual` / `ullAvailVirtual` (ကိုယ့် process ရဲ့ address space)။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwMemoryLoad

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0 – 100` | `0x0 – 0x64` | Memory သုံးစွဲမှု ရာခိုင်နှုန်း |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ အများဆုံးကျတာက `dwLength` မသတ်မှတ်မိလို့ `ERROR_INVALID_PARAMETER` (87) ရတာ။

## Example

```c
MEMORYSTATUSEX ms;
ms.dwLength = sizeof(ms);
if (GlobalMemoryStatusEx(&ms))
    printf("RAM %llu MB, free %llu MB, load %lu%%\n",
           ms.ullTotalPhys / (1024 * 1024),
           ms.ullAvailPhys / (1024 * 1024),
           ms.dwMemoryLoad);
```
