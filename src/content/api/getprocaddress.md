---
name: GetProcAddress
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Load ထားတဲ့ DLL ထဲက function တစ်ခုရဲ့ address ကို နာမည်နဲ့ ရှာပေးတာ။
  Address ရပြီးရင် အဲဒါကို function pointer အဖြစ် ပြောင်းပြီး တိုက်ရိုက်ခေါ်နိုင်တယ်။
why_use: >-
  <code>LoadLibraryW</code> နဲ့ အတွဲလိုက် သုံးရတဲ့ API။ Windows version အသစ်မှာမှ
  ပါတဲ့ function ကို ရှိမရှိ စစ်ပြီး ရှိမှခေါ်တာမျိုး၊ plugin ရဲ့ entry point
  ရှာတာမျိုး ဒီနည်းနဲ့ လုပ်တယ်။ Program စစချင်း link မပါလို့ version အဟောင်းမှာလည်း
  program က စလို့ရနေသေးတယ်။
related: [LoadLibraryW, LoadLibraryExW, GetModuleHandleW, LdrGetProcedureAddress]
pitfalls:
  - "Function နာမည်က ANSI (char*) ပဲ ပေးရတယ်၊ Unicode မဟုတ်ဘူး။ နာမည်က case-sensitive — စာလုံးအကြီးအသေး မှားရင် ရှာမတွေ့ဘူး။"
  - "C++ function တွေရဲ့ export နာမည်က mangled name (ဥပမာ ?Foo@@YAXH@Z) ဖြစ်နေတတ်တယ်။ extern C နဲ့ export မလုပ်ထားရင် နာမည်အလွယ်နဲ့ ရှာမတွေ့ဘူး။"
  - "ရလာတဲ့ pointer က DLL load ရှိနေသရွေ့ပဲ အသက်ရှိတယ်။ FreeLibrary ပြီးရင် ခေါ်လို့မရတော့ဘူး။"
  - "LOAD_LIBRARY_AS_DATAFILE နဲ့ load ထားတဲ့ DLL မှာ ဒီ API အလုပ်မလုပ်ဘူး။"
keywords: [dll, function, export, address, ordinal, proc]
last_updated: "2026-12-30"
---

## Prototype

```c
FARPROC GetProcAddress(
  HMODULE hModule,
  LPCSTR  lpProcName
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hModule | HMODULE | DLL ရဲ့ လက်မှတ်နံပါတ် (handle)။ `LoadLibraryW` ဒါမှမဟုတ် `GetModuleHandleW` က ရတာ |
| lpProcName | LPCSTR | Function နာမည် (ANSI string)။ ဒါမှမဟုတ် ordinal နံပါတ်နဲ့ ရှာချင်ရင် `MAKEINTRESOURCEA(နံပါတ်)` |

Ordinal ဆိုတာ function ကို နာမည်အစား နံပါတ်နဲ့ export လုပ်ထားတာ။ နံပါတ်နဲ့ ရှာရင် `lpProcName` ရဲ့ အပေါ် word က သုညဖြစ်နေရပြီး အောက် word က နံပါတ်ဖြစ်ရတယ် — `MAKEINTRESOURCEA` က အဲဒီပုံစံ လုပ်ပေးတယ်။

Export က တခြား DLL ဆီ forward လုပ်ထားတာဆိုရင်လည်း Windows က အဆုံးထိ လိုက်ရှာပေးပြီး တကယ့် function address ကို ပြန်ပေးတယ်။






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hModule`** — DLL/module ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ လက်မှတ်နံပါတ် (handle)။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `LPCSTR` | ASCII စာသား (တစ်လုံး 1 byte) ရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် function ရဲ့ address (`FARPROC`)၊ ကျရင် `NULL` နဲ့ `GetLastError()` — ပုံမှန် `ERROR_PROC_NOT_FOUND` (127)။

`FARPROC` က generic pointer မို့ ကိုယ်ခေါ်မယ့် function ရဲ့ ပုံစံအတိအကျနဲ့ typedef လုပ်ပြီး cast ပြောင်းခေါ်ရတယ်။ Parameter type မှားရင် compiler က မဖမ်းနိုင်ဘဲ run မှ crash ဖြစ်တတ်လို့ signature ကို သေချာစစ်ပါ။

## Example

```c
typedef int (WINAPI *PFN_MessageBoxW)(HWND, LPCWSTR, LPCWSTR, UINT);

HMODULE h = LoadLibraryW(L"user32.dll");
if (!h) return 1;

PFN_MessageBoxW pMsgBox =
    (PFN_MessageBoxW)GetProcAddress(h, "MessageBoxW");
if (pMsgBox)
    pMsgBox(NULL, L"မင်္ဂလာပါ", L"gwapi", MB_OK);

FreeLibrary(h);
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Dynamic API Resolution ဆိုတဲ့ နည်းလမ်းရဲ့ အဓိက API ဖြစ်တယ် (T1106 Native API၊ T1027 Obfuscated Files or Information နဲ့ တွဲမြင်ရတတ်တယ်)။ သဘောတရားအရ malware က သူသုံးမယ့် Windows function နာမည်တွေကို ဖိုင်ထဲမှာ တိုက်ရိုက်မရေးဘဲ run တဲ့အချိန်မှ ဒီ API နဲ့ ရှာခေါ်တယ် — ဒါကြောင့် ဖိုင်ကို ကြည့်ရုံနဲ့ (static analysis) သူဘာလုပ်မလဲ မသိနိုင်ဘူး။ Reflective loading နဲ့ shellcode loader တွေမှာလည်း function လိပ်စာတွေကို ဒီနည်းနဲ့ ရှာကြတယ်။

စစ်ဆေးရန် — API တစ်ခုတည်းကို log လုပ်တဲ့ Event မရှိပေမဲ့ EDR တွေက ETW Microsoft-Windows-Threat-Intelligence နဲ့ user-mode hook တွေကနေ သံသယဖြစ်ဖွယ် process တစ်ခုက အရေးကြီး function တွေ အများကြီး ဆက်တိုက် resolve လုပ်နေတာကို ဖမ်းနိုင်တယ်။ Sysmon Event ID 7 နဲ့ တွဲကြည့်ရင် ဘယ် DLL တွေကို ဆွဲသုံးနေလဲ မြင်ရတယ်။

ကာကွယ်ရန် — ဒီ API ကိုယ်တိုင်က အန္တရာယ်မဟုတ်ဘူး၊ ပုံမှန် program တွေလည်း သုံးတယ်။ ကာကွယ်သူ အနေနဲ့ function နာမည်တွေကို ဝှက်ထားတဲ့ ဖိုင်၊ import table နည်းနည်းပဲ ရှိတဲ့ exe တွေကို သံသယအဖြစ် သတ်မှတ်ပြီး sandbox မှာ run ကြည့်စစ်ဆေးပါ။
