---
name: Process32FirstW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Toolhelp snapshot ထဲက ပထမဆုံး process အချက်အလက် ယူတာ။
  နောက်ထပ်တွေကို Process32NextW နဲ့ ဆက်ဖတ်ရတယ်။
  A version က Process32FirstA။
why_use: >-
  Process စာရင်း လျှောက်ဖတ်တဲ့ chain ရဲ့ အစ။ နာမည်နဲ့ PID
  ရှာဖို့၊ စာရင်းပြဖို့ သုံးတယ်။
related: [CreateToolhelp32Snapshot, Process32NextW]
pitfalls:
  - "မခေါ်ခင် pe.dwSize = sizeof(PROCESSENTRY32W) လို့ အရင် သတ်မှတ်ရတယ်။ မေ့ရင် API ကျတယ် — ဒါ အမှားအများဆုံး နေရာ။"
  - "szExeFile က ဖိုင်နာမည်ပဲ (ဥပမာ notepad.exe)၊ လမ်းကြောင်း အပြည့်အစုံ မဟုတ်ဘူး။"
keywords: [process32first, Process32FirstA, toolhelp, process စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Process32FirstW(
  HANDLE            hSnapshot,
  LPPROCESSENTRY32W lppe
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hSnapshot | HANDLE | `CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)` ကရတဲ့ လက်မှတ်နံပါတ် (handle) |
| lppe | LPPROCESSENTRY32W | Process အချက်အလက် လက်ခံမယ့် struct။ မခေါ်ခင် `dwSize` သတ်မှတ်ထားရမယ် |

အရေးကြီးတဲ့ field တွေ — `th32ProcessID` (PID), `th32ParentProcessID` (parent PID), `cntThreads` (thread အရေအတွက်), `szExeFile` (exe နာမည်), `pcPriClassBase` (priority)။

## တန်ဖိုးများ

**[TH32CS_*, ERROR_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/process32firstw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSnapshot`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ Process မရှိရင်/ကျရင် `FALSE` + `GetLastError()` — စာရင်းကုန်ရင် `ERROR_NO_MORE_FILES` (18)။

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);          /* မမေ့နဲ့ */
if (Process32FirstW(snap, &pe))
    wprintf(L"first: %lu %s\n", pe.th32ProcessID, pe.szExeFile);
CloseHandle(snap);
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — Process Discovery (MITRE ATT&CK T1057)။** `Process32FirstW` က snapshot ထဲက ပထမဆုံး process ကို ယူတဲ့ function ဖြစ်ပြီး `Process32NextW` နဲ့ တွဲပြီး process စာရင်းတစ်ခုလုံးကို လှည့်ကြည့်တယ်။ Malware က ဒီစာရင်းထဲမှာ antivirus၊ analysis tool၊ ဒါမှမဟုတ် inject လုပ်မယ့် target (ဥပမာ browser, explorer) ကို နာမည်နဲ့ ရှာတယ်။ Security tool တွေ့ရင် ရပ်ပစ်တာ ဒါမှမဟုတ် ရှောင်တာမျိုး လုပ်တတ်လို့ ဒါဟာ anti-analysis ရဲ့ အစိတ်အပိုင်းလည်း ဖြစ်တယ်။

**Defender detection:** Event log တိုက်ရိုက် မရှိလို့ EDR API telemetry မှာ process enumeration လုပ်နေတဲ့ ပုံမှန်မဟုတ်တဲ့ process ကို ကြည့်ရတယ်။ Enumeration ပြီးနောက် Sysmon Event ID 10 (ProcessAccess) နဲ့ target ကို ဝင်တာ၊ Event ID 8 (CreateRemoteThread) နဲ့ thread ဖန်တီးတာ ဆက်လာရင် injection chain အချက်ပြပါ။

ကာကွယ်ရန် — process enumeration ကို ပိတ်ဖို့ မကြိုးစားဘဲ နောက်ဆက်တွဲ injection လုပ်ရပ်တွေကို detect လုပ်ဖို့ EDR ကို ပြင်ဆင်ထားပါ။
