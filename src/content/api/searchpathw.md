---
name: SearchPathW
dll: kernel32.dll
header: processenv.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်နာမည်တစ်ခုကို သတ်မှတ်ထားတဲ့ နေရာတွေမှာ အစဉ်လိုက် လိုက်ရှာပြီး တွေ့တဲ့ လမ်းကြောင်းအပြည့် ပြန်ပေးတာ။
why_use: >-
  Helper program / DLL တစ်ခု ဘယ်မှာရှိလဲ ရှာဖို့။ ဒါပေမယ့် လုံခြုံရေးအတွက် အပြည့်အစုံ လမ်းကြောင်း သုံးတာ ပိုကောင်းတယ်။
related: [GetFullPathNameW, GetSystemDirectoryW, LoadLibraryW]
pitfalls:
  - "lpPath ကို `NULL` ပေးရင် app folder၊ လက်ရှိ folder၊ System32၊ Windows၊ PATH အစဉ်လိုက် ရှာတယ် — လက်ရှိ folder က အန္တရာယ်ရှိတယ်။"
  - "တွေ့တယ်ဆိုတာ ယုံကြည်ရတယ်လို့ မဆိုလိုဘူး — တခြားသူ ထည့်ထားတဲ့ ဖိုင် ဖြစ်နိုင်တယ်။"
keywords: [search path, PATH, find file, SearchPathA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD SearchPathW(
  LPCWSTR lpPath,
  LPCWSTR lpFileName,
  LPCWSTR lpExtension,
  DWORD   nBufferLength,
  LPWSTR  lpBuffer,
  LPWSTR  *lpFilePart
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPath | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှာမယ့် folder များ (`;` ခြား)။ `NULL` ဆိုရင် ပုံမှန် အစဉ်အတိုင်း |
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှာချင်တဲ့ ဖိုင်နာမည် |
| lpExtension | <span class="sal sal-in">[in]</span> | LPCWSTR | နာမည်မှာ extension မပါရင် ထည့်ရှာမယ့် extension၊ မလိုရင် `NULL` |
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | lpBuffer အရွယ်အစား (စာလုံး) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | တွေ့တဲ့ လမ်းကြောင်းအပြည့် ထည့်ပေးမယ့် buffer |
| lpFilePart | <span class="sal sal-out">[out]</span> | LPWSTR* | မလိုရင် `NULL`။ ဖိုင်နာမည် အပိုင်းကို ညွှန်ပေးတယ် |

## Values

**[lpPath = NULL ဆိုရင် ရှာတဲ့ အစဉ် Values →](/gwapi/api/searchpathw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |
| `LPWSTR*` | LPWSTR ရဲ့ လိပ်စာ — API က စာသားတစ်ပိုင်းကို ညွှန်တဲ့ pointer ထည့်ပေးတယ် |

## Return value

တွေ့ရင် လမ်းကြောင်း အရှည်။ Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်။ မတွေ့/ကျရင် `0` + `GetLastError()`။

## Example

```c
WCHAR found[MAX_PATH];
if (SearchPathW(NULL, L"notepad.exe", NULL, MAX_PATH, found, NULL))
    wprintf(L"%s\n", found);
```

## Malicious usage

**Attacker view** — လက်ရှိ folder ကို စောစောရှာတဲ့ အစဉ်ကြောင့် DLL/binary planting တိုက်ခိုက်မှု ဖြစ်တယ် (T1574.001 / T1574.002) — user ဖွင့်တဲ့ folder ထဲ အတုဖိုင် ထည့်ထားရင် program က အဲဒါကို အရင် တွေ့သွားတယ်။

**Defender view** — Downloads လို user folder ထဲက DLL/exe ကို load လုပ်နေတဲ့ process ပါ။

Defense — အပြည့်အစုံ လမ်းကြောင်း သုံးပါ၊ လက်ရှိ folder ကို ရှာတဲ့နေရာထဲက ဖယ်ပါ။
