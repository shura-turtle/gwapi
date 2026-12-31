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

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpModuleName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | DLL နာမည် ဥပမာ `L"kernel32.dll"`။ `NULL` ဆိုရင် ကိုယ့် exe |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် module handle = base address။ မတွေ့ရင် `NULL` + `GetLastError()`။

## Example

```c
HMODULE k32 = GetModuleHandleW(L"kernel32.dll");
FARPROC fn = GetProcAddress(k32, "LoadLibraryW");
printf("LoadLibraryW = %p\n", fn);
```

## Malicious usage

**Attacker view** — Load လုပ်ပြီးသား DLL ရဲ့ လိပ်စာ ယူတဲ့ API ကို dynamic API resolution မှာ သုံးတယ် — import table မှာ နာမည်တွေ မပေါ်အောင် run နေတုန်းမှ လိုတဲ့ function တွေကို ရှာယူတဲ့ သဘောပါ (Native API, T1106)။ ntdll ရဲ့ လိပ်စာ ယူပြီး EDR hook တွေ ဖြုတ်ချတဲ့ unhooking နည်းလမ်းရဲ့ အစလည်း ဖြစ်နိုင်တယ် (Impair Defenses, T1562.001)။

**Defender view** — import နည်းနည်းပဲ ရှိပြီး run မှ API တွေ အများကြီး ရှာယူနေတဲ့ process၊ Sysmon Event 7 (ImageLoaded) မှာ ထူးဆန်းတဲ့ DLL load တွေပါ။

Defense — EDR ရဲ့ behavior detection ကို ဖွင့်ထားပြီး static import စစ်ဆေးမှုတစ်ခုတည်းနဲ့ မဆုံးဖြတ်ပါနဲ့။
