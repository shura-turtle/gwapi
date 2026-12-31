---
name: EnumProcessModules
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုထဲ load လုပ်ထားတဲ့ module (exe + DLL) အားလုံးရဲ့
  handle စာရင်း ပေးတာ။ Windows 7 ကစပြီး kernel32.dll ထဲမှာ
  K32EnumProcessModules ဆိုတဲ့ နာမည်နဲ့လည်း ရှိတယ်။
why_use: >-
  Target process ထဲ ဘယ် DLL တွေ ရှိလဲ သိဖို့၊ module ရဲ့
  base address ရှာဖို့ သုံးတယ်။ Injector/debugger တွေရဲ့ အခြေခံ။
related: [EnumProcesses, GetModuleBaseNameW, OpenProcess, CreateToolhelp32Snapshot]
pitfalls:
  - "cb နဲ့ lpcbNeeded က byte အရေအတွက်။ lpcbNeeded က cb ထက် ကြီးရင် array မလောက်ဘူး၊ ကြီးကြီးယူပြီး ထပ်ခေါ်။"
  - "64-bit process က 32-bit process ရဲ့ module တွေ ကြည့်ချင်ရင် EnumProcessModulesEx မှာ LIST_MODULES_ALL သုံးရတယ်။ ဒီ API နဲ့ဆို စာရင်း မပြည့်ဘူး/ကျတယ်။"
  - "စာရင်းရဲ့ ပထမဆုံး module က ပုံမှန် exe ကိုယ်တိုင်ပဲ။"
keywords: [enum modules, K32EnumProcessModules, dll စာရင်း, module စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumProcessModules(
  HANDLE  hProcess,
  HMODULE *lphModule,
  DWORD   cb,
  LPDWORD lpcbNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION \| PROCESS_VM_READ` access လိုတယ် |
| lphModule | <span class="sal sal-out">[out]</span> | HMODULE* | module ရဲ့ handle တွေ လက်ခံမယ့် array |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Array အရွယ်အစား (byte) |
| lpcbNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | လိုအပ်တဲ့ byte အရေအတွက် ပြန်ပေးမယ့် လိပ်စာ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwFilterFlag — LIST_MODULES_*

| Name | Hex | Meaning |
|---|---|---|
| `LIST_MODULES_DEFAULT` | `0x0 (0)` | Default |
| `LIST_MODULES_32BIT` | `0x1 (1)` | 32-bit module များ |
| `LIST_MODULES_64BIT` | `0x2 (2)` | 64-bit module များ |
| `LIST_MODULES_ALL` | `0x3 (3)` | အကုန် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ Module အရေအတွက်က `lpcbNeeded / sizeof(HMODULE)`။ ကျရင် `FALSE` + `GetLastError()` — access မလောက်ရင် `ERROR_ACCESS_DENIED` (5) အများဆုံး။

## Example

```c
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ,
                       FALSE, pid);
if (!h) return 1;
HMODULE mods[256];
DWORD needed;
if (EnumProcessModules(h, mods, sizeof(mods), &needed)) {
    DWORD count = needed / sizeof(HMODULE);
    printf("%lu modules, exe base = %p\n", count, (void*)mods[0]);
}
CloseHandle(h);
```


## Malicious usage

**Attacker view** — **Technique — Process / Module Discovery (MITRE ATT&CK T1057, T1518 Software Discovery)။** `EnumProcessModules` က process တစ်ခုထဲမှာ load လုပ်ထားတဲ့ DLL စာရင်းကို ပြန်ပေးလို့ malware က target process ထဲမှာ security DLL ပါသလား၊ ကိုယ် inject လုပ်ထားတဲ့ module ရောက်သွားပြီလား၊ ဒါမှမဟုတ် ဘယ် DLL version ရှိနေသလဲ ဆိုတာတွေ စစ်နိုင်တယ်။ ကိုယ့် process ကိုယ်တိုင်ရဲ့ module စာရင်းကို ကြည့်ပြီး analysis tool ရဲ့ DLL ပါနေသလား စစ်တာက anti-analysis နည်းတစ်ခုလည်း ဖြစ်တယ်။

**Defender view** — Event log တိုက်ရိုက် မရှိလို့ EDR API telemetry မှာ တခြား process ရဲ့ module စာရင်းကို လှည့်ကြည့်နေတဲ့ process ကို ကြည့်ရတယ်။ Sysmon Event ID 10 (ProcessAccess) မှာ query အခွင့်အရေးနဲ့ process အများကြီးကို ဆက်တိုက်ဝင်နေရင် discovery pattern ပါ။

Defense — EDR behavior detection ကို ဖွင့်ထားပြီး module enumeration နောက်မှာ injection ဆက်ဖြစ်တာကို alert ထားပါ။
