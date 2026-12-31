---
name: GetModuleFileNameExW
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ထဲမှာ load ထားတဲ့ module (exe/DLL) ရဲ့
  လမ်းကြောင်းအပြည့်အစုံကို ပေးတာ။ GetModuleBaseNameW က နာမည်ပဲ ပေးပြီး ဒါက
  folder အပါအဝင် အပြည့်ပေးတယ်။ Windows 7 ကစပြီး kernel32.dll ထဲမှာ
  K32GetModuleFileNameExW ဆိုတဲ့ နာမည်နဲ့လည်း ရှိတယ်။
why_use: >-
  Process တစ်ခု ဘယ် exe ကနေ run နေလဲ၊ ဘယ် DLL တွေ ဘယ် folder ကနေ load
  လုပ်ထားလဲ သိချင်ရင် သုံးတယ်။ EnumProcesses + EnumProcessModules နဲ့
  တွဲပြီး Task Manager လို စာရင်းမျိုး ဆောက်တဲ့နေရာမှာ အခြေခံပဲ။
related: [GetModuleBaseNameW, EnumProcessModules, EnumProcesses, OpenProcess]
pitfalls:
  - "hModule ကို NULL ပေးရင် အဲဒီ process ရဲ့ exe လမ်းကြောင်းပဲ ရတယ် — module စာရင်း မလိုဘူး။"
  - "Process handle မှာ PROCESS_QUERY_INFORMATION (ဒါမှမဟုတ် PROCESS_QUERY_LIMITED_INFORMATION) နဲ့ PROCESS_VM_READ access လိုတယ်။ မရှိရင် ERROR_ACCESS_DENIED (5) ကျတယ်။"
  - "32-bit program က 64-bit process ရဲ့ module တွေကို မှန်မှန် မဖတ်နိုင်ဘူး။ Bitness တူအောင် build လုပ်ပါ။"
  - "Buffer မလောက်ရင် ပြန်တန်ဖိုးက nSize နဲ့ တူနေပြီး နာမည်က ပြတ်နေတယ် — buffer ကြီးကြီး ယူပြီး ထပ်ခေါ်ပါ။"
keywords: [module လမ်းကြောင်း, K32GetModuleFileNameExW, exe path, dll path, process နာမည်]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetModuleFileNameExW(
  HANDLE  hProcess,
  HMODULE hModule,
  LPWSTR  lpFilename,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | ကြည့်ချင်တဲ့ process ရဲ့ handle။ ရတဲ့နေရာ: `OpenProcess` |
| hModule | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HMODULE | လမ်းကြောင်းသိချင်တဲ့ module ရဲ့ handle (`EnumProcessModules` ကရတာ)။ exe ပဲ လိုရင် `NULL` |
| lpFilename | <span class="sal sal-out">[out]</span> | LPWSTR | လမ်းကြောင်း လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး အရေအတွက်၊ byte မဟုတ်ဘူး) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | ပုံမှန် လမ်းကြောင်း အရှည်ဆုံး — ရှည်တဲ့ လမ်းကြောင်းဆို buffer ကြီးကြီး ပေး |
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အကြောင်း မေးခွင့် access |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အကန့်အသတ်နဲ့ မေးခွင့် — Vista ကစပြီး ရှိတယ် |
| `PROCESS_VM_READ` | `0x0010` | Process memory ဖတ်ခွင့် access |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access မလောက်ရင် ဒီ error |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: `OpenProcess` / `CreateProcessW`။ လိုတဲ့ access: `PROCESS_QUERY_INFORMATION | PROCESS_VM_READ`။
- **`hModule`** — DLL/module ရဲ့ handle (တကယ်တော့ memory ထဲက စတင်လိပ်စာ)။ ရတဲ့နေရာ: `EnumProcessModules`။ ပိတ်စရာ မလိုဘူး။
- သုံးပြီးရင် `hProcess` ကို `CloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ ကျရင် `0` + `GetLastError()`။ ပြန်တန်ဖိုးက `nSize` နဲ့ တူနေရင် လမ်းကြောင်း ပြတ်နေနိုင်လို့ buffer ကြီးပြီး ထပ်ခေါ်ပါ။

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
#pragma comment(lib, "psapi.lib")

HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ,
                       FALSE, pid);
WCHAR path[MAX_PATH];
if (h && GetModuleFileNameExW(h, NULL, path, MAX_PATH))
    wprintf(L"exe: %s\n", path);   /* NULL = the exe itself */
if (h) CloseHandle(h);
```

## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057)။** Malware က process စာရင်းကနေ exe လမ်းကြောင်းအပြည့်အစုံကို ယူပြီး security tool တွေ ဘယ်မှာလဲ၊ ကိုယ် inject လုပ်မယ့် target က ဘယ် folder က run နေလဲ ခွဲခြားတယ်။ နာမည်တူ အတုတွေ (ဥပမာ System32 မဟုတ်တဲ့နေရာက svchost.exe) ကိုလည်း ဒီနည်းနဲ့ပဲ defender က ဖမ်းတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ EDR API telemetry မှာ enumeration ပြီးနောက် `OpenProcess` (Sysmon Event ID 10) လို access တွေ ဆက်ဖြစ်လာရင် chain အဖြစ် ကြည့်ပါ။

Defense — EDR မှာ discovery ကနေ injection အထိ ဆက်စပ်တဲ့ behavior chain ကို detect လုပ်အောင် ပြင်ဆင်ထားပါ။
