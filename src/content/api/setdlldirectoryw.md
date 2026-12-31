---
name: SetDllDirectoryW
dll: kernel32.dll
header: winbase.h
category: dll-loader
status: documented
min_windows: Windows XP SP1+
summary: >-
  DLL ရှာတဲ့ လမ်းကြောင်းထဲ folder တစ်ခု ထပ်ထည့်/ဖယ်ပေးတာ။ အထူးသဖြင့် လက်ရှိ folder (current directory) ကို ရှာစာရင်းက ဖယ်ပစ်ဖို့ သုံးကြတယ်။
why_use: >-
  DLL planting တိုက်ခိုက်မှုကို ကာဖို့ အဓိက။ Program က DLL နာမည်ပဲပေးပြီး load ရင် Windows က folder အစဉ်လိုက် ရှာတယ် — လက်ရှိ folder မှာ DLL အတု ထည့်ထားရင် အတုကို အရင် load မိသွားနိုင်တယ်။ SetDllDirectoryW(L"") ခေါ်လိုက်ရင် လက်ရှိ folder ကို မရှာတော့ဘူး။
related: [AddDllDirectory, LoadLibraryW, LoadLibraryExW, GetModuleHandleW]
pitfalls:
  - "Empty string L\"\" ပေးရင် လက်ရှိ folder ကို ရှာစာရင်းက ဖယ်တယ်။ NULL ပေးရင် ပုံမှန်အတိုင်း ပြန်ဖြစ်တယ် — နှစ်ခု မတူဘူး၊ မရောနဲ့။"
  - "ဒါက process တစ်ခုလုံးကို သက်ရောက်တယ်၊ thread တစ်ခုတည်း မဟုတ်ဘူး။ တခြား code က မျှော်လင့်ထားတဲ့ DLL ရှာပုံ ပျက်သွားနိုင်တယ်။"
  - "Folder တစ်ခုပဲ ထည့်လို့ရတယ်၊ ထပ်ခေါ်ရင် အဟောင်းကို အစားထိုးတယ်။ Folder အများကြီး လိုရင် AddDllDirectory သုံး။"
  - "ခေတ်သစ် နည်းက SetDefaultDllDirectories + AddDllDirectory အတွဲပဲ။ ဒါက ခေတ်ဟောင်း နည်းဖြစ်နေပြီ။"
keywords: [SetDllDirectoryA, DLL search, DLL planting, ရှာလမ်းကြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetDllDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ထပ်ထည့်မယ့် folder လမ်းကြောင်း။ `L""` = လက်ရှိ folder ကို ဖယ်၊ `NULL` = ပုံမှန်အတိုင်း ပြန်ထား |

## Values

**[DLL ရှာတဲ့နေရာ flag များ Values →](/gwapi/api/setdlldirectoryw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |
| **Current directory** | Program ကို run တဲ့ အချိန်မှာ ရှိနေတဲ့ folder။ .exe ရှိတဲ့ folder နဲ့ မတူနိုင်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* လက်ရှိ folder က DLL အတုကို မ load မိအောင် ဖယ်ထား */
SetDllDirectoryW(L"");
HMODULE h = LoadLibraryW(L"mylib.dll");
if (!h) printf("fail: %lu\n", GetLastError());
```


## Malicious usage

**Attacker view** — DLL Search Order Hijacking (T1574.001) နဲ့ ဆက်စပ်တယ်။ ဒီ API က DLL ရှာတဲ့ လမ်းကြောင်းကို ပြောင်းပေးနိုင်တာမို့ တိုက်ခိုက်သူက program တစ်ခုအတွင်း ဒါကို ခေါ်နိုင်သွားရင် နောက်ပိုင်း load မယ့် DLL တွေကို သူထိန်းချုပ်ထားတဲ့ folder ကနေ အရင်ရှာအောင် လှည့်ပေးနိုင်တယ်။ သဘောတရားအရ ဒါက search order ကို ကိုယ့်ဘက် ဆွဲယူတဲ့ အဆင့်ဖြစ်တယ်။

**Defender view** — တိုက်ရိုက် log မရှိပေမဲ့ အကျိုးဆက်ကို Sysmon Event ID 7 (ImageLoad) မှာ မြင်ရတယ် — တရားဝင် program က user folder / Temp ထဲက DLL ကို load လုပ်နေရင် သံသယပါ။ EDR ရဲ့ API စောင့်ကြည့်မှုကလည်း ဒီ function ခေါ်တာကို မှတ်နိုင်တယ်။

Defense — ကိုယ့် program မှာ ဒီ API နဲ့ search directory ကို လုံခြုံတဲ့နေရာမှာပဲ သတ်မှတ်ပါ၊ user ရေးလို့ရတဲ့ folder ကို ဘယ်တော့မှ မညွှန်ပါနဲ့။ ပိုကောင်းတာက LoadLibraryExW flag တွေနဲ့ နေရာအတိအကျ ကန့်သတ်တာပါ။
