---
name: GetModuleInformation
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုထဲ load လုပ်ထားတဲ့ module (exe ဒါမှမဟုတ် DLL) တစ်ခုရဲ့
  base address၊ အရွယ်အစားနဲ့ entry point ကို MODULEINFO struct နဲ့ ယူတာ။
why_use: >-
  Module တစ်ခု memory ထဲ ဘယ်နေရာကနေ ဘယ်နေရာအထိ ရှိလဲ သိချင်ရင် သုံးတယ်။
  Debugger၊ memory scanner၊ dump tool တွေမှာ အသုံးများတယ်။
related: [EnumProcessModules, GetModuleFileNameExW, OpenProcess]
pitfalls:
  - "cb မှာ sizeof(MODULEINFO) အတိအကျ ပေးရတယ်။ မှားပေးရင် FALSE ပြန်တယ်။"
  - "LOAD_LIBRARY_AS_DATAFILE နဲ့ load လုပ်ထားတဲ့ module အတွက် အချက်အလက် မရဘူး။"
keywords: [module, dll, base address, moduleinfo, module အချက်အလက်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetModuleInformation(
  HANDLE       hProcess,
  HMODULE      hModule,
  LPMODULEINFO lpmodinfo,
  DWORD        cb
);
```

Link လုပ်ရင် `psapi.lib` လိုတယ်။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Module ရှိနေတဲ့ process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) နဲ့ `PROCESS_VM_READ` (`0x0010`) နှစ်ခုလုံး ပါရမယ် |
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | Module ရဲ့ handle။ `EnumProcessModules` ကနေ ရတယ်။ ကိုယ့် process ဆိုရင် `GetModuleHandleW(NULL)` က exe ကိုယ်တိုင် |
| lpmodinfo | <span class="sal sal-out">[out]</span> | LPMODULEINFO | အဖြေ ရေးထည့်ပေးမယ့် `MODULEINFO` struct ရဲ့ လိပ်စာ |
| cb | <span class="sal sal-in">[in]</span> | DWORD | `MODULEINFO` struct ရဲ့ အရွယ်အစား — `sizeof(MODULEINFO)` ပဲ ပေးရတယ် |

## Values

**[MODULEINFO struct ရဲ့ field များ, hProcess မှာ လိုတဲ့ access rights Values →](/gwapi/api/getmoduleinformation/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `HMODULE` | Module (exe/DLL) ရဲ့ handle။ တကယ်တော့ module ရဲ့ base address ကိုယ်တိုင်ပဲ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Module** | Process ထဲ load လုပ်ထားတဲ့ exe ဖိုင် ဒါမှမဟုတ် DLL ဖိုင် တစ်ခုချင်းစီ |
| **Base address** | Module တစ်ခု memory ထဲမှာ စတင်တဲ့ လိပ်စာ။ ASLR ကြောင့် run တိုင်း ပြောင်းနိုင်တယ် |
| **Entry point** | Code စတင် run တဲ့ လိပ်စာ |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ struct ထဲမှာ အဖြေ။ ကျရင် `FALSE` —
`GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    MODULEINFO mi;
    HMODULE hMod = GetModuleHandleW(NULL);   /* ကိုယ့် exe */
    if (!GetModuleInformation(GetCurrentProcess(), hMod, &mi, sizeof(mi))) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("base = %p, size = %lu bytes, entry = %p\n",
           mi.lpBaseOfDll, mi.SizeOfImage, mi.EntryPoint);
    return 0;
}
```
