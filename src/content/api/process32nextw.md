---
name: Process32NextW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Toolhelp snapshot ထဲက နောက် process တစ်ခုကို ယူတာ။
  Process32FirstW နဲ့ စပြီး ဒါကို loop ပတ်ခေါ်ရင် စာရင်းအကုန် ရတယ်။
  A version က Process32NextA။
why_use: >-
  Process စာရင်း အကုန်လျှောက်ဖတ်ဖို့၊ နာမည်တူတဲ့ process ရဲ့
  PID ရှာဖို့ သုံးတယ်။
related: [CreateToolhelp32Snapshot, Process32FirstW]
pitfalls:
  - "Process32FirstW မခေါ်ဘဲ Next ကနေ မစနဲ့။ Chain က First → Next → Next ... အစဉ်လိုက် သွားရတယ်။"
  - "FALSE ပြန်ပြီး ERROR_NO_MORE_FILES (18) ဆိုရင် စာရင်းကုန်တာ၊ error အစစ် မဟုတ်ဘူး။"
  - "dwSize ကို First မခေါ်ခင် သတ်မှတ်ထားပြီးရင် Next တွေမှာ ထပ်သတ်မှတ်စရာ မလိုဘူး။"
keywords: [process32next, Process32NextA, toolhelp, process စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Process32NextW(
  HANDLE            hSnapshot,
  LPPROCESSENTRY32W lppe
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | `CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)` ကရတဲ့ handle |
| lppe | <span class="sal sal-inout">[in, out]</span> | LPPROCESSENTRY32W | နောက် process အချက်အလက် လက်ခံမယ့် struct (`dwSize` သတ်မှတ်ပြီး ဖြစ်ရမယ်) |

Field တွေက `Process32FirstW` နဲ့ အတူတူပဲ — `th32ProcessID`, `th32ParentProcessID`, `cntThreads`, `szExeFile`။

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/api/process32nextw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSnapshot`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

နောက် process ရှိရင် `TRUE`။ စာရင်းကုန်ရင် `FALSE` + `ERROR_NO_MORE_FILES` (18) — ဒါ ပုံမှန် အဆုံးသတ်ပဲ။

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
if (snap == INVALID_HANDLE_VALUE) return 1;

PROCESSENTRY32W pe;
pe.dwSize = sizeof(pe);
if (Process32FirstW(snap, &pe)) {
    do {
        if (_wcsicmp(pe.szExeFile, L"notepad.exe") == 0)
            printf("notepad pid = %lu\n", pe.th32ProcessID);
    } while (Process32NextW(snap, &pe));
}
CloseHandle(snap);
```
