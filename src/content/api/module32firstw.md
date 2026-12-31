---
name: Module32FirstW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Toolhelp module snapshot ထဲက ပထမဆုံး module (exe/DLL)
  အချက်အလက် ယူတာ။ နောက်ထပ်တွေကို Module32NextW နဲ့ ဆက်ဖတ်ရတယ်။
  A version က Module32FirstA။
why_use: >-
  Process တစ်ခုထဲ ဘယ် DLL တွေ load လုပ်ထားလဲ၊ module ရဲ့
  base address က ဘယ်မှာလဲ သိဖို့ သုံးတယ်။
related: [CreateToolhelp32Snapshot, Module32NextW, EnumProcessModules]
pitfalls:
  - "မခေါ်ခင် me.dwSize = sizeof(MODULEENTRY32W) လို့ အရင် သတ်မှတ်ရတယ်။ မေ့ရင် API ကျတယ်။"
  - "Snapshot ကို TH32CS_SNAPMODULE နဲ့ target PID ထည့်ပြီး ရိုက်ထားမှ ရတယ်။ Process snapshot နဲ့ မရဘူး။"
  - "64-bit process က 32-bit process ရဲ့ module တွေ ကြည့်ရင် snapshot မှာ TH32CS_SNAPMODULE32 ပါ တွဲထည့်ရတယ်။"
keywords: [module32first, Module32FirstA, toolhelp, dll စာရင်း, module စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Module32FirstW(
  HANDLE           hSnapshot,
  LPMODULEENTRY32W lpme
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | `CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid)` ကရတဲ့ handle |
| lpme | <span class="sal sal-inout">[in, out]</span> | LPMODULEENTRY32W | Module အချက်အလက် လက်ခံမယ့် struct။ မခေါ်ခင် `dwSize` သတ်မှတ်ထားရမယ် |

အရေးကြီးတဲ့ field တွေ — `szModule` (နာမည်၊ ဥပမာ kernel32.dll), `szExePath` (လမ်းကြောင်း အပြည့်အစုံ), `modBaseAddr` (base address), `modBaseSize` (အရွယ်အစား byte), `hModule`, `th32ProcessID`။

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/api/module32firstw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSnapshot`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ Module မရှိရင်/ကျရင် `FALSE` + `GetLastError()` — စာရင်းကုန်ရင် `ERROR_NO_MORE_FILES` (18)။

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(
    TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32, pid);
if (snap == INVALID_HANDLE_VALUE) return 1;

MODULEENTRY32W me;
me.dwSize = sizeof(me);          /* မမေ့နဲ့ */
if (Module32FirstW(snap, &me))
    wprintf(L"first: %s at %p\n", me.szModule, me.modBaseAddr);
CloseHandle(snap);
```
