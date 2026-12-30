---
name: AddDllDirectory
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows 8+
summary: >-
  DLL ရှာဖို့ folder တစ်ခုကို စာရင်းထဲ ထပ်ထည့်ပေးတာ။ Folder အများကြီး ထည့်လို့ရပြီး တစ်ခုချင်း ပြန်ဖယ်လို့လည်း ရတယ်။
why_use: >-
  ကိုယ့် DLL တွေကို subfolder ထဲ ခွဲထားတဲ့အခါ (ဥပမာ plugins\\၊ libs\\) LoadLibraryW က အဲဒီ folder ထဲမှာပါ ရှာအောင် လုပ်ဖို့။ SetDllDirectoryW ထက် လုံခြုံပြီး ထိန်းရလွယ်တယ်။
related: [SetDllDirectoryW, LoadLibraryExW, LoadLibraryW, FreeLibrary]
pitfalls:
  - "ဒီ folder တွေကို တကယ်ရှာဖို့ LoadLibraryExW မှာ LOAD_LIBRARY_SEARCH_USER_DIRS (သို့) DEFAULT_DIRS flag ပေးရတယ်၊ ဒါမှမဟုတ် SetDefaultDllDirectories နဲ့ အရင် သတ်မှတ်ရတယ်။ ဒါချည်း ခေါ်ထားရုံနဲ့ ပုံမှန် LoadLibraryW က ရှာချင်မှ ရှာမယ်။"
  - "ပြန်ရတဲ့ cookie ကို သိမ်းထား — RemoveDllDirectory(cookie) နဲ့ ဖယ်ဖို့ လိုတယ်။ Cookie က handle မဟုတ်ဘူး၊ CloseHandle မခေါ်နဲ့။"
  - "Relative path မပေးနဲ့၊ full path ပေး။ လက်ရှိ folder ပြောင်းသွားရင် လမ်းကြောင်း လွဲသွားမယ်။"
keywords: [DLL directory, plugin folder, RemoveDllDirectory, SetDefaultDllDirectories]
last_updated: "2026-12-30"
---

## Prototype

```c
DLL_DIRECTORY_COOKIE AddDllDirectory(
  PCWSTR NewDirectory
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| NewDirectory | PCWSTR | ထပ်ထည့်မယ့် folder ရဲ့ full path |

## တန်ဖိုးများ

**[DLL ရှာတဲ့နေရာ flag များ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/adddlldirectory/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DLL_DIRECTORY_COOKIE` | ထည့်လိုက်တဲ့ folder ကို ပြန်ဖယ်ဖို့ သုံးတဲ့ မှတ်သားနံပါတ်။ Handle မဟုတ် |
| `PCWSTR` | Unicode စာသားရဲ့ လိပ်စာ (LPCWSTR နဲ့ အတူတူပဲ) |

## Return value

အောင်မြင်ရင် cookie ပြန်ရတယ်။ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
DLL_DIRECTORY_COOKIE c = AddDllDirectory(L"C:\\MyApp\\libs");
if (!c) { printf("fail: %lu\n", GetLastError()); return 1; }
HMODULE h = LoadLibraryExW(L"mylib.dll", NULL,
    LOAD_LIBRARY_SEARCH_USER_DIRS | LOAD_LIBRARY_SEARCH_SYSTEM32);
/* သုံးပြီး RemoveDllDirectory(c); */
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

DLL Search Order Hijacking (T1574.001) နဲ့ ဆက်စပ်တယ်။ ဒီ API က DLL ရှာတဲ့ စာရင်းထဲကို folder အသစ် ထည့်ပေးနိုင်တာမို့ တိုက်ခိုက်သူက program အတွင်း ခေါ်နိုင်သွားရင် သူ့ DLL ရှိတဲ့ folder ကို ရှာတဲ့စာရင်းထဲ သွင်းပြီး နောက် load မယ့် DLL တွေကို အစားထိုးနိုင်တယ်။ Plugin system တွေကို အလွဲသုံးတဲ့ hijack တွေမှာလည်း တွေ့ရတယ်။

စစ်ဆေးရန် — Sysmon Event ID 7 (ImageLoad) မှာ program ရဲ့ ပုံမှန် folder မဟုတ်တဲ့နေရာက DLL load ဖြစ်တာကို ကြည့်ပါ။ EDR API telemetry မှာလည်း ဒီ function ကို သံသယဖြစ်ဖွယ် process က ခေါ်တာ ပေါ်နိုင်တယ်။

ကာကွယ်ရန် — ကိုယ့် program မှာ ထည့်တဲ့ directory တွေက admin ပဲ ရေးလို့ရတဲ့နေရာ ဖြစ်ပါစေ၊ user input ကနေ လာတဲ့ လမ်းကြောင်းကို ဒီ API ထဲ တိုက်ရိုက် မထည့်ပါနဲ့။
