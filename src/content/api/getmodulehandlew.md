---
name: GetModuleHandleW
dll: kernel32.dll
header: libloaderapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ထဲ load ထားပြီးသား DLL (သို့ exe ကိုယ်တိုင်) ရဲ့
  base address ပေးတာ။ အသစ် load မလုပ်ဘူး — ရှိပြီးသားကိုပဲ ရှာပေးတာ။
why_use: >-
  GetProcAddress နဲ့ တွဲပြီး DLL function address ရှာဖို့၊
  ကိုယ့် exe ရဲ့ base address သိဖို့ သုံးတယ်။ Injection မှာလည်း အမြဲပါတယ်။
related: [GetModuleFileNameW, CreateRemoteThread]
pitfalls:
  - "NULL ပေးရင် ကိုယ့် exe ရဲ့ handle (base address) ပြန်ရတယ်။"
  - "DLL မ load ရသေးရင် NULL ပြန်တယ်၊ error က ERROR_MOD_NOT_FOUND (126)။ Load ချင်ရင် LoadLibraryW သုံး။"
  - "ပြန်ရတဲ့ handle ကို FreeLibrary နဲ့ ပိတ်စရာ မလိုဘူး — reference count မတိုးထားလို့။"
keywords: [module handle, base address, dll, kernel32]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE GetModuleHandleW(
  LPCWSTR lpModuleName
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpModuleName | LPCWSTR | DLL နာမည် ဥပမာ `L"kernel32.dll"`။ `NULL` ဆိုရင် ကိုယ့် exe |






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ လက်မှတ်နံပါတ် (handle)။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် module handle = base address။ မတွေ့ရင် `NULL` + `GetLastError()`။

## Example

```c
HMODULE k32 = GetModuleHandleW(L"kernel32.dll");
FARPROC fn = GetProcAddress(k32, "LoadLibraryW");
printf("LoadLibraryW = %p\n", fn);
```
