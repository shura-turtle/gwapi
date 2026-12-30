---
name: DisableThreadLibraryCalls
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  DLL တစ်ခုအတွက် thread အသစ်စတိုင်း၊ thread ပိတ်တိုင်း လာတဲ့
  <code>DLL_THREAD_ATTACH</code> / <code>DLL_THREAD_DETACH</code> အသိပေးချက်တွေကို
  ပိတ်ပေးတာ။ ပုံမှန်ဆို process ထဲ thread တစ်ခုစတိုင်း load ထားသမျှ DLL တိုင်းရဲ့
  <code>DllMain</code> ကို ခေါ်ပေးနေရတယ်။
why_use: >-
  DLL က thread အလိုက် ဘာမှ ပြင်ဆင်စရာ၊ သိမ်းစရာ မရှိရင် ဒီအသိပေးချက်တွေက
  အလုပ်ပိုသက်သက်ပဲ။ ပိတ်ထားလိုက်ရင် thread စတာ ပိုမြန်တယ်၊ loader lock
  အတွက် လုရတာလည်း နည်းသွားတယ်။
related: [LoadLibraryW, FreeLibrary]
pitfalls:
  - "Thread အလိုက် data (per-thread state) ပြင်ဆင်ဖို့ DllMain ကို မှီခိုနေတဲ့ DLL ဆိုရင် ဒါကို မခေါ်နဲ့။ Thread attach အသိပေးချက် မလာတော့လို့ data မပြင်ရသေးဘဲ function ခေါ်မိပြီး crash ဖြစ်နိုင်တယ်။"
  - "ပိတ်တာက thread အသိပေးချက်ပဲ။ DLL_PROCESS_ATTACH / DLL_PROCESS_DETACH က ဆက်လာနေဦးမယ်။"
  - "TLS callback တွေကိုတော့ ဒီ API က မပိတ်ဘူး။ TLS callback သုံးထားရင် thread စတိုင်း ဆက် run နေဦးမယ်။"
  - "C runtime ကို static link လုပ်ထားတဲ့ DLL တွေမှာ thread အလိုက် CRT ပြင်ဆင်မှုတွေ ရှိနိုင်တယ်။ သေချာမသိရင် မပိတ်တာ ပိုစိတ်ချရတယ်။"
keywords: [dllmain, thread attach, detach, dll, performance, loader lock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DisableThreadLibraryCalls(
  HMODULE hLibModule
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hLibModule | HMODULE | အသိပေးချက် ပိတ်ချင်တဲ့ DLL ရဲ့ လက်မှတ်နံပါတ် (handle)။ ပုံမှန်အားဖြင့် ကိုယ့် DLL ကိုယ်တိုင် — `DllMain` ရဲ့ ပထမ parameter `hinstDLL` |

ပုံမှန် အသုံးပြုပုံက DLL ရဲ့ `DllMain` ထဲ `DLL_PROCESS_ATTACH` ရတဲ့အချိန်မှာ တစ်ခါခေါ်ထားလိုက်တာပဲ။ အဲဒီနောက်ပိုင်း thread အသစ်တွေအတွက် ဒီ DLL ရဲ့ `DllMain` ကို thread အသိပေးချက်နဲ့ မခေါ်တော့ဘူး။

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
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `HINSTANCE` | Program/DLL ရဲ့ လက်မှတ်နံပါတ် — HMODULE နဲ့ အတူတူပဲ |

## Return value

အောင်မြင်ရင် nonzero၊ ကျရင် `0` နဲ့ `GetLastError()`။ Handle မှားနေရင် ကျတတ်တယ်။

## Example

```c
BOOL WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved)
{
    if (fdwReason == DLL_PROCESS_ATTACH) {
        /* ဒီ DLL က thread အလိုက် ဘာမှ မလုပ်ဘူး */
        DisableThreadLibraryCalls(hinstDLL);
    }
    return TRUE;
}
```
