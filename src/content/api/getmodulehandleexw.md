---
name: GetModuleHandleExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP SP1+
summary: >-
  Process ထဲ load ပြီးသား DLL (ဒါမှမဟုတ် ကိုယ့် .exe) ရဲ့ handle ကို ယူပေးတာ။
  <code>GetModuleHandleW</code> နဲ့ ကွာတာက reference count တိုးမတိုး၊
  DLL ကို အပြီးတိုင် pin လုပ်ထားမလား ဆိုတာကို flag နဲ့ ရွေးနိုင်တာပဲ။
why_use: >-
  DLL က load မဖြစ်သေးရင် အသစ်မload ဘဲ handle ပဲ လိုတဲ့အခါ သုံးတယ်။
  နောက်တစ်ခုက address တစ်ခုပေးပြီး အဲဒီ address က ဘယ် DLL ထဲမှာလဲ ဆိုတာ
  ပြန်ရှာတာ — crash log, hook, module ခွဲခြားတာတွေမှာ အသုံးဝင်တယ်။
related: [GetModuleHandleW, LoadLibraryW, FreeLibrary, GetModuleFileNameW]
pitfalls:
  - "ပုံမှန် (flag 0) ခေါ်ရင် reference count တိုးတယ်။ သုံးပြီးရင် FreeLibrary ပြန်လုပ်ပေးရတယ်။ UNCHANGED_REFCOUNT သုံးရင်တော့ မတိုးဘူး၊ Free လည်း မလုပ်ရဘူး — ဒါပေမယ့် DLL က ကိုယ်သုံးနေတုန်း unload ဖြစ်သွားနိုင်တဲ့ အန္တရာယ် ရှိတယ်။"
  - "PIN flag သုံးရင် DLL က process ပိတ်တဲ့အထိ unload လုပ်လို့ မရတော့ဘူး။ FreeLibrary ခေါ်လည်း မထွက်ဘူး။ တကယ်လိုမှ သုံးပါ။"
  - "DLL က load မဖြစ်သေးရင် ဒီ API က load မလုပ်ပေးဘူး၊ ကျသွားတယ်။ Load ချင်ရင် LoadLibraryW သုံးပါ။"
keywords: [module, handle, refcount, pin, from address, dll]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetModuleHandleExW(
  DWORD   dwFlags,
  LPCWSTR lpModuleName,
  HMODULE *phModule
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | အောက်က flag တွေ။ `0` ဆိုရင် count တိုးပြီး handle ပေး |
| lpModuleName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | DLL နာမည်။ `NULL` ဆိုရင် ကိုယ့် .exe ရဲ့ handle။ `FROM_ADDRESS` flag ပါရင်တော့ ဒါက နာမည်မဟုတ်ဘဲ module ထဲက address တစ်ခု |
| phModule | <span class="sal sal-out">[out]</span> | HMODULE* | handle ထည့်ပေးမယ့် နေရာ |

| Flag | အဓိပ္ပာယ် |
|---|---|
| `GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT` (0x2) | Reference count မတိုးဘူး။ `GetModuleHandleW` နဲ့ အတူတူဖြစ်သွားတယ် |
| `GET_MODULE_HANDLE_EX_FLAG_PIN` (0x1) | DLL ကို pin လုပ်ထား — process မပိတ်မချင်း unload မဖြစ်တော့ဘူး |
| `GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS` (0x4) | `lpModuleName` ကို address လို့ ယူပြီး အဲဒီ address ပါတဲ့ module ကို ရှာပေး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwFlags — GET_MODULE_HANDLE_EX_FLAG_* အကုန်

| Name | Hex | Meaning |
|---|---|---|
| `GET_MODULE_HANDLE_EX_FLAG_PIN` | `0x00000001` | DLL ကို unload မလုပ်အောင် pin လုပ်ထား |
| `GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT` | `0x00000002` | Reference count မတိုးနဲ့ |
| `GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS` | `0x00000004` | lpModuleName က နာမည်မဟုတ်၊ address ဖြစ်တယ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`dwFlags`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`phModule`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် nonzero နဲ့ `*phModule` ထဲမှာ handle၊ ကျရင် `0` နဲ့ `GetLastError()` — module ရှာမတွေ့ရင် `ERROR_MOD_NOT_FOUND` (126)။

## Example

```c
HMODULE h = NULL;

/* load ပြီးသား ntdll handle ကို count တိုးပြီး ယူ */
if (GetModuleHandleExW(0, L"ntdll.dll", &h)) {
    /* ... သုံး ... */
    FreeLibrary(h);   /* count တိုးထားလို့ ပြန်လျှော့ */
}

/* address တစ်ခုက ဘယ် module ထဲမှာလဲ */
HMODULE hOwner = NULL;
GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS |
                   GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT,
                   (LPCWSTR)&GetModuleHandleExW, &hOwner);
```
