---
name: GetModuleBaseNameW
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Module တစ်ခုရဲ့ ဖိုင်နာမည်ပဲ (လမ်းကြောင်း မပါ) ပေးတာ၊
  ဥပမာ kernel32.dll။ A version က GetModuleBaseNameA။
  Windows 7 ကစပြီး kernel32.dll ထဲမှာ K32GetModuleBaseNameW
  ဆိုတဲ့ နာမည်နဲ့လည်း ရှိတယ်။
why_use: >-
  EnumProcessModules ကရတဲ့ handle တွေကို နာမည်ပြောင်းပြီး
  ဘယ် DLL လဲ ခွဲခြားဖို့ သုံးတယ်။ Process နာမည် သိချင်ရင်
  ပထမဆုံး module (exe) ရဲ့ နာမည်ကို ယူ။
related: [EnumProcessModules, EnumProcesses, OpenProcess]
pitfalls:
  - "နာမည်ပဲ ရတယ်၊ လမ်းကြောင်း အပြည့်အစုံ လိုချင်ရင် GetModuleFileNameExW သုံး။"
  - "Process handle မှာ PROCESS_QUERY_INFORMATION | PROCESS_VM_READ access မရှိရင် ကျတယ်။"
keywords: [module base name, GetModuleBaseNameA, K32GetModuleBaseNameW, dll နာမည်, process နာမည်]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetModuleBaseNameW(
  HANDLE  hProcess,
  HMODULE hModule,
  LPWSTR  lpBaseName,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | process ရဲ့ handle |
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | နာမည်သိချင်တဲ့ module ရဲ့ handle (`EnumProcessModules` ကရတာ) |
| lpBaseName | <span class="sal sal-out">[out]</span> | LPWSTR | နာမည် လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | ပုံမှန် လမ်းကြောင်း အရှည်ဆုံး — ရှည်တဲ့ လမ်းကြောင်းဆို buffer ကြီးကြီး ပေး |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | Buffer မလုံလောက်ရင် ဒီ error |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`hModule`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ ကျရင် `0` + `GetLastError()` — access မလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
HMODULE mods[1];
DWORD needed;
if (EnumProcessModules(hProcess, mods, sizeof(mods), &needed)) {
    WCHAR name[MAX_PATH];
    if (GetModuleBaseNameW(hProcess, mods[0], name, MAX_PATH))
        wprintf(L"exe: %s\n", name);
}
```
