---
name: Module32NextW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Toolhelp module snapshot ထဲက နောက် module တစ်ခုကို ယူတာ။
  Module32FirstW နဲ့ စပြီး ဒါကို loop ပတ်ခေါ်ရင် DLL စာရင်းအကုန် ရတယ်။
  A version က Module32NextA။
why_use: >-
  Process ထဲက module အားလုံး လျှောက်ကြည့်ဖို့၊ နာမည်တူတဲ့
  DLL ရဲ့ base address ရှာဖို့ သုံးတယ်။
related: [CreateToolhelp32Snapshot, Module32FirstW, EnumProcessModules]
pitfalls:
  - "Module32FirstW မခေါ်ဘဲ Next ကနေ မစနဲ့။ Chain က First → Next → Next ... အစဉ်လိုက် သွားရတယ်။"
  - "FALSE ပြန်ပြီး ERROR_NO_MORE_FILES (18) ဆိုရင် စာရင်းကုန်တာ၊ error အစစ် မဟုတ်ဘူး။"
  - "dwSize ကို First မခေါ်ခင် သတ်မှတ်ထားပြီးရင် Next တွေမှာ ထပ်သတ်မှတ်စရာ မလိုဘူး။"
keywords: [module32next, Module32NextA, toolhelp, dll စာရင်း, module စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Module32NextW(
  HANDLE           hSnapshot,
  LPMODULEENTRY32W lpme
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hSnapshot | HANDLE | `CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid)` ကရတဲ့ လက်မှတ်နံပါတ် (handle) |
| lpme | LPMODULEENTRY32W | နောက် module အချက်အလက် လက်ခံမယ့် struct (`dwSize` သတ်မှတ်ပြီး ဖြစ်ရမယ်) |

Field တွေက `Module32FirstW` နဲ့ အတူတူပဲ — `szModule`, `szExePath`, `modBaseAddr`, `modBaseSize`, `hModule`။

## တန်ဖိုးများ

**[TH32CS_*, ERROR_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/module32nextw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSnapshot`** — DLL/module ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

နောက် module ရှိရင် `TRUE`။ စာရင်းကုန်ရင် `FALSE` + `ERROR_NO_MORE_FILES` (18) — ဒါ ပုံမှန် အဆုံးသတ်ပဲ။

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(
    TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32, pid);
if (snap == INVALID_HANDLE_VALUE) return 1;

MODULEENTRY32W me;
me.dwSize = sizeof(me);
if (Module32FirstW(snap, &me)) {
    do {
        wprintf(L"%p  %s\n", me.modBaseAddr, me.szModule);
    } while (Module32NextW(snap, &me));
}
CloseHandle(snap);
```
