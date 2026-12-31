---
name: GetModuleFileNameW
dll: kernel32.dll
header: libloaderapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Module (exe/DLL) တစ်ခုရဲ့ ဖိုင်လမ်းကြောင်း အပြည့်အစုံ ပေးတာ။
  NULL ပေးရင် ကိုယ့် exe ရဲ့ လမ်းကြောင်း ရတယ်။
why_use: >-
  ကိုယ့် program ဘယ်နေရာက run နေလဲ သိဖို့၊ config ဖိုင်ကို
  exe ဘေးမှာ ရှာဖို့ သုံးတယ်။
related: [GetModuleHandleW]
pitfalls:
  - "Buffer သေးရင် လမ်းကြောင်း ပြတ်ပြီး ပြန်လာတယ်၊ GetLastError က ERROR_INSUFFICIENT_BUFFER (122) ဖြစ်တယ်။ Return တန်ဖိုး buffer အရွယ်နဲ့ တူနေရင် သတိထား။"
  - "Working directory နဲ့ exe နေရာက မတူဘူး။ ဖိုင်ရှာရင် ဒီ API နဲ့ exe နေရာ အရင်ယူ။"
keywords: [module path, exe path, လမ်းကြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetModuleFileNameW(
  HMODULE hModule,
  LPWSTR  lpFilename,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HMODULE | module ရဲ့ handle။ `NULL` ဆိုရင် ကိုယ့် exe |
| lpFilename | <span class="sal sal-out">[out]</span> | LPWSTR | လမ်းကြောင်း လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံးအရေအတွက်) |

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

- **`hModule`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် ပြန်တယ်။ ကျရင် `0` + `GetLastError()`။

## Example

```c
WCHAR path[MAX_PATH];
DWORD n = GetModuleFileNameW(NULL, path, MAX_PATH);
if (n) wprintf(L"exe: %s\n", path);
```

## Malicious usage

**Attacker view** — ကိုယ့် exe/DLL ရဲ့ path ကို မေးတဲ့ API ကို malware က ကိုယ် ဘယ်နေရာကနေ run နေလဲ စစ်ဆေးတဲ့ နေရာမှာ သုံးတယ် — temp folder ဒါမှမဟုတ် analysis ပတ်ဝန်းကျင်ရဲ့ path ဖြစ်နေရင် မလုပ်ဘဲ နေတာမျိုး၊ ကိုယ့်ဖိုင်ကို တခြားနေရာ ကူးပြီး persistence ပြင်တာမျိုးပါ (System Information Discovery, T1082 / System Checks, T1497.001)။

**Defender view** — temp/AppData ကနေ run နေတဲ့ executable တွေ (Sysmon Event 1 ရဲ့ Image path)၊ path စစ်ပြီးမှ ရပ်သွားတဲ့ process ပုံစံမျိုးပါ။

Defense — user ရေးလို့ရတဲ့ folder တွေကနေ executable run ခွင့်ကို AppLocker/WDAC နဲ့ ကန့်သတ်ပါ။
