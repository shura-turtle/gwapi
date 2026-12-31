---
name: CreateToolhelp32Snapshot
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Process/thread/module စာရင်းရဲ့ ဓာတ်ပုံ (snapshot) တစ်ပုံ ရိုက်ပေးတာ။
  အဲဒီ snapshot ကို Process32FirstW/NextW၊ Module32FirstW/NextW တို့နဲ့
  တစ်ခုချင်း လျှောက်ဖတ်ရတယ်။
why_use: >-
  Run နေတဲ့ process အားလုံး စာရင်းယူဖို့ အလွယ်ဆုံးနည်း။
  နာမည်နဲ့ PID ရှာတဲ့ tool တွေ ဒါကို သုံးတယ်။
related: [Process32FirstW, Process32NextW, Module32FirstW, Module32NextW, EnumProcesses]
pitfalls:
  - "Snapshot က ရိုက်တဲ့အချိန် တစ်ချက်စာပဲ။ ဖတ်နေတုန်း process အသစ်ပေါ်တာ၊ သေတာတွေ snapshot ထဲ မပါဘူး/ပါနေနိုင်တယ်။"
  - "ကျရင် NULL မဟုတ်ဘဲ INVALID_HANDLE_VALUE ပြန်တယ်။ စစ်တဲ့အခါ မမှားနဲ့။"
  - "Module snapshot (TH32CS_SNAPMODULE) က process တစ်ခုတည်းအတွက်ပဲ၊ th32ProcessID မှာ အဲဒီ PID ထည့်ရတယ်။ 64-bit ကနေ 32-bit process ကြည့်ရင် TH32CS_SNAPMODULE32 ပါ တွဲထည့်။ ERROR_BAD_LENGTH (24) ကျရင် ထပ်ခေါ်ကြည့်။"
  - "သုံးပြီးရင် CloseHandle() နဲ့ ပိတ်။"
keywords: [toolhelp, snapshot, process စာရင်း, th32cs]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateToolhelp32Snapshot(
  DWORD dwFlags,
  DWORD th32ProcessID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ဘာစာရင်း ရိုက်မလဲ။ `TH32CS_SNAPPROCESS` = process အားလုံး၊ `TH32CS_SNAPMODULE` = module တွေ၊ `TH32CS_SNAPTHREAD` = thread တွေ။ `\|` နဲ့ တွဲလို့ရတယ် |
| th32ProcessID | <span class="sal sal-in">[in]</span> | DWORD | Module/heap snapshot အတွက် target PID။ Process snapshot ဆိုရင် `0` ထည့် (လျစ်လျူရှုတယ်)၊ module မှာ `0` ဆိုရင် ကိုယ့် process |

## Values

**[dwFlags (TH32CS_*) Values →](/gwapi/api/createtoolhelp32snapshot/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် snapshot handle။ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);
if (Process32FirstW(snap, &pe)) {
    do {
        wprintf(L"%5lu  %s\n", pe.th32ProcessID, pe.szExeFile);
    } while (Process32NextW(snap, &pe));
}
CloseHandle(snap);
```


## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057)။** `CreateToolhelp32Snapshot` က run နေတဲ့ process၊ thread၊ module စာရင်းကို တစ်ခါတည်း ရိုက်ယူနိုင်လို့ malware က စစချင်းမှာ စက်ပေါ်မှာ ဘာတွေရှိနေသလဲ စစ်တဲ့နေရာမှာ အလွန်သုံးတယ်။ Antivirus / EDR process ရှိနေသလား၊ sandbox tool တွေ run နေသလား၊ inject လုပ်ဖို့ သင့်တော်တဲ့ target process ရှိသလား ဆိုတာတွေကို ဒီ snapshot ကနေ သိနိုင်တယ်။ ဒါဟာ တိုက်ခိုက်မှု မစခင် ပတ်ဝန်းကျင်ကို ကြည့်တဲ့ reconnaissance အဆင့်ပါ။

**Defender view** — Snapshot ယူတာကိုယ်တိုင်မှာ event log မထွက်ပေမယ့် EDR API telemetry မှာ process စာရင်းကို ထပ်ခါထပ်ခါ ယူနေတဲ့ ပုံမှန်မဟုတ်တဲ့ process ကို မြင်နိုင်တယ်။ နောက်ဆက်တွဲ Sysmon Event ID 10 (ProcessAccess) နဲ့ တခြား process ကို ဝင်တာ တွဲလာရင် ပိုသံသယရှိရမယ်။

Defense — EDR behavior detection ကို ဖွင့်ထားပြီး process enumeration ပြီးနောက် injection လုပ်ရပ်တွေ ဆက်ဖြစ်တာကို alert ထားပါ။
