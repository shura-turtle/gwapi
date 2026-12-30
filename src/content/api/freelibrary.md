---
name: FreeLibrary
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Load ထားတဲ့ DLL ကို ပြန်လွှတ်ပေးတာ။ တကယ်တော့ DLL ကို ချက်ချင်းဖြုတ်ချတာ မဟုတ်ဘူး —
  reference count ကို တစ်ခု လျှော့ပေးတာ။ Count သုညဖြစ်သွားမှ DLL က
  process memory ထဲက တကယ် ထွက်သွားတယ်။
why_use: >-
  Plugin ကို unload လုပ်ချင်တာ၊ DLL ဖိုင်ကို update လုပ်ဖို့ lock လွှတ်ချင်တာ၊
  memory ပြန်သိမ်းချင်တာမျိုးမှာ သုံးတယ်။ Load တစ်ခါလုပ်ရင် Free တစ်ခါ —
  ဒီအတွဲကို ညီအောင် ထိန်းရတယ်။
related: [LoadLibraryW, LoadLibraryExW, GetModuleHandleExW, LdrUnloadDll]
pitfalls:
  - "GetModuleHandleW က reference count မတိုးပေးဘူး။ အဲဒီ handle ကို FreeLibrary လုပ်မိရင် သူများသုံးနေတဲ့ DLL ကို ကိုယ်က ဖြုတ်ချမိသလို ဖြစ်နိုင်တယ်။ LoadLibrary / GetModuleHandleExW (UNCHANGED_REFCOUNT မပါ) က ရတဲ့ handle ပဲ Free လုပ်ရတယ်။"
  - "Free ပြီးတဲ့ DLL ထဲက function pointer တွေ ဆက်ခေါ်ရင် crash ဖြစ်မယ်။ Pointer တွေကို Free မလုပ်ခင် အကုန် ရပ်ထားရတယ်။"
  - "DllMain ထဲကနေ FreeLibrary မခေါ်နဲ့။ Loader lock ကိုင်ထားချိန်မို့ deadlock ဖြစ်နိုင်တယ်။"
keywords: [dll, unload, free, refcount, reference count]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FreeLibrary(
  HMODULE hLibModule
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hLibModule | HMODULE | `LoadLibraryW` / `LoadLibraryExW` / `GetModuleHandleExW` က ရထားတဲ့ လက်မှတ်နံပါတ် (handle) |

Reference count ဆိုတာ ဒီလိုအလုပ်လုပ်တယ် — DLL တစ်ခုကို `LoadLibraryW` သုံးခါခေါ်ရင် count က 3 ဖြစ်ပြီး handle သုံးခုလုံးက တန်ဖိုးတူတူပဲ။ `FreeLibrary` တစ်ခါခေါ်ရင် 2 ဖြစ်သွားတယ်၊ DLL က ဆက်ရှိနေသေးတယ်။ သုံးခါလုံး Free ပြီးမှ count သုညဖြစ်ပြီး DLL ရဲ့ `DllMain` ကို `DLL_PROCESS_DETACH` နဲ့ ခေါ်ကာ memory ကနေ ဖြုတ်ချတယ်။

မှတ်ချက် — process စစချင်း link ပါလာတဲ့ DLL တွေ (ဥပမာ kernel32) ကို Free လုပ်ဖို့ မလိုဘူး။ Process ပိတ်ရင် Windows က အကုန် သိမ်းပေးတယ်။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | Reference count လျှော့ပြီးပြီ |
| `FALSE` | `0x0` | ကျတယ် — GetLastError() စစ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hLibModule`** — DLL/module ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ လက်မှတ်နံပါတ် (handle)။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တဲ့ တန်ဖိုး (nonzero)၊ ကျရင် `0` နဲ့ `GetLastError()`။ Handle မှားနေရင် `ERROR_INVALID_HANDLE` (6) ရတတ်တယ်။

သတိထားရမှာက Free အောင်မြင်တယ်ဆိုတာ count လျှော့ပြီးပြီလို့ပဲ ဆိုလိုတာ။ တခြားနေရာက load ထားသေးရင် DLL က memory ထဲ ဆက်ရှိနေနိုင်သေးတယ်။

## Example

```c
HMODULE h = LoadLibraryW(L"plugin.dll");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* ... plugin function တွေ သုံး ... */

FreeLibrary(h);   /* count လျှော့၊ သုညဖြစ်ရင် unload */
h = NULL;
```
