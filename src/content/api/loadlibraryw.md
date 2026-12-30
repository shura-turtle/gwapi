---
name: LoadLibraryW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  DLL ဖိုင်တစ်ခုကို ကိုယ့် process ထဲ load လုပ်ပြီး သုံးလို့ရအောင် လုပ်ပေးတာ။
  DLL ဆိုတာ တခြား program တွေနဲ့ မျှသုံးလို့ရတဲ့ function အစုအဝေး ပါတဲ့ဖိုင်။
  Load ပြီးရင် အဲဒီ DLL ထဲက function တွေကို <code>GetProcAddress</code> နဲ့ ရှာခေါ်နိုင်တယ်။
why_use: >-
  Program စစချင်း link မလုပ်ထားတဲ့ DLL ကို run နေတုန်းမှ လိုမှ load ချင်တဲ့အခါ သုံးတယ်။
  Plugin စနစ်၊ optional feature၊ Windows version အလိုက် function ရွေးခေါ်တာမျိုးတွေ
  ဒီနည်းနဲ့ လုပ်ကြတယ်။
related: [LoadLibraryExW, GetProcAddress, FreeLibrary, GetModuleHandleW]
pitfalls:
  - "နာမည်ပဲပေးပြီး path အပြည့်မပေးရင် Windows က သတ်မှတ်ထားတဲ့ search order အတိုင်း နေရာအမျိုးမျိုးမှာ ရှာတယ်။ ကိုယ်မရည်ရွယ်တဲ့ folder ထဲက DLL အတုကို အရင် load မိသွားနိုင်တယ် (DLL planting / sideloading)။ လုံခြုံချင်ရင် path အပြည့်ပေးပါ၊ ဒါမှမဟုတ် LoadLibraryExW ရဲ့ search flag တွေသုံးပါ။"
  - "32-bit program က 64-bit DLL ကို load လို့မရဘူး၊ ပြောင်းပြန်လည်း မရဘူး။ Architecture တူမှရတယ်။"
  - "Load လုပ်တိုင်း DLL ရဲ့ reference count တိုးတယ်။ သုံးပြီးရင် FreeLibrary နဲ့ အကြိမ်ရေ တူအောင် ပြန်လျှော့ပေးရတယ်။"
keywords: [dll, load, plugin, library, dll load, module]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE LoadLibraryW(
  LPCWSTR lpLibFileName
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpLibFileName | LPCWSTR | Load ချင်တဲ့ DLL နာမည် ဒါမှမဟုတ် path အပြည့်။ ဥပမာ `L"user32.dll"` ဒါမှမဟုတ် `L"C:\\MyApp\\plugin.dll"`။ Extension မပါရင် `.dll` လို့ ယူဆတယ် |

နာမည်ပဲပေးရင် Windows က ဒီအစဉ်အတိုင်း ရှာတယ် (SafeDllSearchMode ဖွင့်ထားတဲ့ ပုံမှန်အခြေအနေ) —

1. ကိုယ့် program (.exe) ရှိတဲ့ folder
2. System32 folder
3. System folder (16-bit ခေတ်က အကြွင်း)
4. Windows folder
5. လက်ရှိ current directory
6. PATH environment variable ထဲက folder တွေ

အဲဒီမတိုင်ခင် DLL က process ထဲ load ပြီးသားလား၊ KnownDLLs စာရင်းထဲပါလား အရင်စစ်တယ်။ Load ပြီးသားဆိုရင် ထပ်မload တော့ဘဲ ရှိပြီးသား handle ကိုပဲ ပြန်ပေးပြီး reference count ပဲ တိုးပေးတယ်။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### DLL ရှာတဲ့ အစဉ် (နာမည်ပဲ ပေးရင်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `1` | `—` | ကိုယ့် .exe ရှိတဲ့ folder |
| `2` | `—` | System32 folder |
| `3` | `—` | Windows folder ရဲ့ system folder (16-bit) |
| `4` | `—` | Windows folder |
| `5` | `—` | Current directory |
| `6` | `—` | PATH ထဲက folder များ |

SafeDllSearchMode ဖွင့်ထားရင် (ပုံမှန်) current directory က System32/Windows နောက်မှ ရှာတယ်။ လုံခြုံချင်ရင် LoadLibraryExW ရဲ့ `LOAD_LIBRARY_SEARCH_SYSTEM32` (`0x800`) လို flag သုံးပါ။

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ လက်မှတ်နံပါတ် (handle)။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `HMODULE` handle — ဒါက DLL က memory ထဲ load ဝင်သွားတဲ့ base address ပဲ။ ကျရင် `NULL`၊ အကြောင်းကို `GetLastError()` နဲ့ ကြည့်ရတယ်။

- `ERROR_MOD_NOT_FOUND` (126) — DLL ကို ရှာမတွေ့ဘူး၊ ဒါမှမဟုတ် အဲဒီ DLL မှီခိုနေတဲ့ နောက် DLL တစ်ခု ပျောက်နေတာ
- `ERROR_BAD_EXE_FORMAT` (193) — ဖိုင်က DLL မဟုတ်ဘူး၊ ဒါမှမဟုတ် 32/64-bit မတူဘူး
- `ERROR_DLL_INIT_FAILED` (1114) — DLL ရဲ့ `DllMain` က `DLL_PROCESS_ATTACH` မှာ FALSE ပြန်လို့ load ကျတာ

Load အောင်မြင်ရင် DLL ရဲ့ `DllMain` ကို `DLL_PROCESS_ATTACH` နဲ့ ခေါ်ပြီးသား ဖြစ်တယ်။ အဲဒီအချိန်မှာ loader lock ကိုင်ထားတာမို့ `DllMain` ထဲကနေ တခြား DLL ထပ်မload သင့်ဘူး၊ deadlock ဖြစ်နိုင်တယ်။

## Example

```c
HMODULE h = LoadLibraryW(L"user32.dll");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* ... GetProcAddress(h, "...") နဲ့ function ရှာခေါ် ... */

FreeLibrary(h);
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

DLL Sideloading / DLL Search Order Hijacking (MITRE ATT&CK T1574.002 / T1574.001) မှာ အဓိက သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက တရားဝင် program တစ်ခုရဲ့ ဘေးမှာ နာမည်တူ DLL အတုတစ်ခု ထားလိုက်ရင် program က အစစ်အစား အတုကို ဒီ API နဲ့ load လုပ်မိပြီး တိုက်ခိုက်သူ့ code က တရားဝင် program ရဲ့ နာမည်အောက်မှာ run သွားတယ်။ နောက်တစ်မျိုးက Reflective Loading / Manual Mapping (T1620) — disk ပေါ်မှာ ဖိုင်မရှိဘဲ memory ထဲကပဲ DLL load လုပ်တဲ့ နည်းလမ်းတွေမှာလည်း loader ကို လှည့်စားဖို့ သုံးကြတယ်။

စစ်ဆေးရန် — Sysmon Event ID 7 (ImageLoad) မှာ တရားဝင် exe တစ်ခုက ပုံမှန်မဟုတ်တဲ့ folder (Temp, Downloads, user folder) ထဲက DLL load လုပ်တာ၊ လက်မှတ် (signature) မရှိတဲ့ DLL load ဖြစ်တာတွေကို ကြည့်ပါ။ Microsoft-Windows-CodeIntegrity/Operational log နဲ့ ETW Microsoft-Windows-Threat-Intelligence provider ကလည်း သံသယဖြစ်ဖွယ် load တွေကို ဖမ်းပေးနိုင်တယ်။

ကာကွယ်ရန် — DLL ကို နာမည်အတိုနဲ့ မload ဘဲ full path သုံးပါ၊ `LOAD_LIBRARY_SEARCH_SYSTEM32` လို flag နဲ့ ရှာတဲ့နေရာကို ကန့်သတ်ပါ၊ program folder ကို user တွေ ရေးလို့မရအောင် permission ပိတ်ထားပါ။
