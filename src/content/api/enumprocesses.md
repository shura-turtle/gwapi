---
name: EnumProcesses
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  အခု run နေတဲ့ process အားလုံးရဲ့ PID စာရင်း ပေးတာ။
  Windows 7 ကစပြီး kernel32.dll ထဲမှာ K32EnumProcesses ဆိုတဲ့
  နာမည်နဲ့လည်း ရှိတယ်၊ အလုပ်လုပ်ပုံ အတူတူပဲ။
why_use: >-
  Task Manager လို tool တွေ၊ process ရှာတဲ့ program တွေက
  PID စာရင်းကနေ စတယ်။
related: [EnumProcessModules, GetModuleBaseNameW, CreateToolhelp32Snapshot, OpenProcess]
pitfalls:
  - "Array သေးလွန်းရင် error မပြဘူး — ပြည့်တဲ့အထိပဲ ဖြည့်ပြီး ပြန်တယ်။ lpcbNeeded က cb နဲ့ တူနေရင် array ကြီးကြီး ယူပြီး ထပ်ခေါ်ရတဲ့ loop လိုတယ်။"
  - "cb နဲ့ lpcbNeeded က byte အရေအတွက်၊ PID အရေအတွက် မဟုတ်ဘူး။ အရေအတွက်က lpcbNeeded / sizeof(DWORD)။"
  - "PID 0 က System Idle Process။ ဖွင့်လို့ မရဘူး၊ ကျော်သွား။"
keywords: [enum processes, K32EnumProcesses, pid စာရင်း, process စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumProcesses(
  DWORD   *lpidProcess,
  DWORD   cb,
  LPDWORD lpcbNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpidProcess | <span class="sal sal-out">[out]</span> | DWORD* | PID တွေ လက်ခံမယ့် array |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Array အရွယ်အစား (byte) |
| lpcbNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ရေးလိုက်တဲ့ byte အရေအတွက် ပြန်ပေးမယ့် လိပ်စာ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `lpidProcess array` | `DWORD[]` | PID စာရင်း ပြန်ရတယ် — cb က byte အရွယ်၊ lpcbNeeded က တကယ်ရေးလိုက်တဲ့ byte |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ သတိထား — array မလောက်တာကို ကျတယ်လို့ မပြဘူး။ `lpcbNeeded == cb` ဖြစ်နေရင် PID တချို့ ကျန်ခဲ့နိုင်လို့ array နှစ်ဆ ကြီးပြီး ထပ်ခေါ်ရတယ်။

## Example

```c
DWORD pids[1024], needed;
if (!EnumProcesses(pids, sizeof(pids), &needed)) return 1;
if (needed == sizeof(pids)) {
    /* array ပြည့်သွားပြီ — ကြီးကြီးယူပြီး ထပ်ခေါ်ရမယ် */
}
DWORD count = needed / sizeof(DWORD);
for (DWORD i = 0; i < count; i++)
    printf("pid %lu\n", pids[i]);
```


## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057)။** `EnumProcesses` က run နေတဲ့ process ID စာရင်းကို ပြန်ပေးတဲ့ PSAPI function ဖြစ်ပြီး malware က စက်ပေါ်က process တွေကို စစ်တဲ့ နောက်တစ်နည်းပါ။ Snapshot နည်းနဲ့ မတူတဲ့ API ကို သုံးတာက တချို့ detection rule တွေကို ရှောင်ဖို့ ဖြစ်နိုင်တယ်။ ရလာတဲ့ PID စာရင်းကနေ process နာမည်တွေ ဆက်ရှာပြီး security tool ရှိမရှိ၊ inject လုပ်မယ့် target ရှိမရှိ ဆုံးဖြတ်တယ်။

**Defender view** — သီးသန့် event log မရှိလို့ EDR API telemetry နဲ့ behavior ကို ကြည့်ရတယ် — enumeration ပြီးနောက် Sysmon Event ID 10 (ProcessAccess)၊ Event ID 8 (CreateRemoteThread) လို injection အဆင့်တွေ ဆက်ဖြစ်ရင် chain တစ်ခုလုံးကို alert လုပ်သင့်တယ်။

Defense — EDR မှာ discovery ကနေ injection အထိ ဆက်စပ်တဲ့ behavior chain ကို detect လုပ်အောင် ပြင်ဆင်ထားပါ။
