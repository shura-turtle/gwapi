---
name: EmptyWorkingSet
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုရဲ့ working set ကို အကုန် ထုတ်ပစ်တာ — RAM ထဲမှာ ရှိနေတဲ့
  page တွေကို standby/modified list ဘက် ရွှေ့လိုက်တယ်။
  SetProcessWorkingSetSize(h, -1, -1) ခေါ်တာနဲ့ အတူတူပဲ။ Windows 7 ကစပြီး
  kernel32.dll ထဲမှာ K32EmptyWorkingSet ဆိုတဲ့ နာမည်နဲ့လည်း ရှိတယ်။
why_use: >-
  Program တစ်ခုက အလုပ်ကြီးတစ်ခု ပြီးသွားလို့ RAM ပြန်လွှတ်ပေးချင်ရင်၊
  ဒါမှမဟုတ် memory တိုင်းတာမှု စမ်းသပ်ဖို့ working set ကို ရှင်းချင်ရင်
  သုံးတယ်။
related: [QueryWorkingSet, GetProcessMemoryInfo, OpenProcess]
pitfalls:
  - "Page တွေ RAM က ထွက်သွားပေမယ့် process က ဆက်သုံးရင် page fault နဲ့ ပြန်ဝင်လာတယ် — “memory လွတ်သွားပြီ” ဆိုတာ ခဏပဲ။ Task Manager မှာ ကိန်းကျသွားတာ မြင်ရပေမယ့် တကယ် သက်သာတာ မဟုတ်ဘူး။"
  - "Process handle မှာ PROCESS_SET_QUOTA access လိုတယ်။"
  - "တခြား process ကို လုပ်ပေးရင် အဲဒီ process က နောက်တစ်ခါ သုံးတဲ့အခါ နှေးသွားတယ် — မလိုဘဲ မလုပ်ပါနဲ့။"
keywords: [working set ရှင်း, K32EmptyWorkingSet, RAM လွှတ်, memory trim]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EmptyWorkingSet(
  HANDLE hProcess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Working set ရှင်းချင်တဲ့ process ရဲ့ handle။ ကိုယ့် process ဆို `GetCurrentProcess()` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_SET_QUOTA` | `0x0100` | လိုတဲ့ access right |
| `SetProcessWorkingSetSize(h,-1,-1)` | `—` | အလုပ်လုပ်ပုံ အတူတူပဲ ဖြစ်တဲ့ ခေါ်နည်း |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access မလောက်ရင် ဒီ error |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: `OpenProcess` / `GetCurrentProcess`။ လိုတဲ့ access: `PROCESS_SET_QUOTA`။
- `GetCurrentProcess()` ကရတဲ့ pseudo-handle ကို ပိတ်စရာ မလိုဘူး။ `OpenProcess` ကရတာကိုတော့ `CloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **Working set** | Process တစ်ခုရဲ့ page တွေထဲက အခု physical RAM ထဲမှာ တကယ်ရှိနေတဲ့ အပိုင်း |
| **Page fault** | RAM ထဲမှာ မရှိတဲ့ page ကို သုံးမိလို့ Windows က disk/standby ကနေ ပြန်ယူပေးရတဲ့ အဖြစ် — နှေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
#include <windows.h>
#include <psapi.h>
#pragma comment(lib, "psapi.lib")

/* after a big job, give the RAM back */
EmptyWorkingSet(GetCurrentProcess());
```

## Malicious usage

**Attacker view** — Malware က memory dump မလုပ်ခင် ဒါမှမဟုတ် scan မခံခင် ကိုယ့် working set ကို ရှင်းပြီး RAM ထဲက အမှတ်အသားတွေ လျှော့ချတဲ့ anti-forensic အဆင့်အဖြစ် သုံးတတ်တယ်။ Page တွေက standby list မှာ ကျန်နေသေးလို့ အကုန် ပျောက်တာ မဟုတ်ဘူး။

**Defender view** — သီးသန့် event log မရှိဘူး။ EDR telemetry မှာ ကိုယ့်ကိုယ်ကို trim လုပ်တာ ထပ်ခါထပ်ခါ ဖြစ်နေရင် သတိထားပါ။

Defense — Memory forensic လုပ်ရင် standby list ကိုပါ ထည့်စစ်ပါ၊ working set ပဲ မကြည့်ပါနဲ့။
