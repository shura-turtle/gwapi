---
name: LoadLibraryExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  <code>LoadLibraryW</code> ရဲ့ အဆင့်မြင့်ပုံစံ။ DLL ကို ဘယ်နေရာတွေမှာ ရှာရမလဲ၊
  တကယ် run ဖို့ load တာလား resource ဖတ်ဖို့ပဲလား ဆိုတာကို flag တွေနဲ့
  ကိုယ်တိုင် ထိန်းချုပ်နိုင်တယ်။
why_use: >-
  လုံခြုံရေးအတွက် အဓိကသုံးတယ်။ Search နေရာကို System32 တစ်ခုတည်းလို
  ကျဉ်းထားလိုက်ရင် DLL အတု ထည့်ထားခံရတဲ့ DLL planting တိုက်ခိုက်မှုကို ကာနိုင်တယ်။
  နောက်တစ်ခုက DLL ကို execute မလုပ်ဘဲ icon, string စတဲ့ resource ပဲ ဖတ်ချင်တဲ့အခါ။
related: [LoadLibraryW, GetProcAddress, FreeLibrary]
pitfalls:
  - "LOAD_LIBRARY_AS_DATAFILE နဲ့ load ထားတဲ့ handle က တကယ့် module handle မဟုတ်ဘူး။ GetProcAddress ခေါ်လို့မရဘူး၊ DllMain လည်း မrun ဘူး။ Resource ဖတ်ဖို့သက်သက်ပဲ။"
  - "DONT_RESOLVE_DLL_REFERENCES က ခေတ်ဟောင်း flag။ မှီခို DLL တွေ မload ဘဲ ထားတာမို့ function ခေါ်မိရင် crash ဖြစ်နိုင်တယ်။ Resource ဖတ်ဖို့ဆို AS_DATAFILE / AS_IMAGE_RESOURCE သုံးပါ။"
  - "SEARCH flag တွေကို LOAD_WITH_ALTERED_SEARCH_PATH နဲ့ တွဲသုံးလို့မရဘူး။ တစ်ခုပဲ ရွေးရတယ်။"
keywords: [dll, load, search order, security, datafile, resource, dll planting]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE LoadLibraryExW(
  LPCWSTR lpLibFileName,
  HANDLE  hFile,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpLibFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | DLL နာမည် ဒါမှမဟုတ် path အပြည့် |
| hFile | <span class="sal sal-reserved">[reserved]</span> | HANDLE | အမြဲ `NULL` ထားရတယ်။ အနာဂတ်အတွက် reserved |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | အောက်က flag တွေ ပေါင်းပေးတာ။ `0` ဆိုရင် `LoadLibraryW` နဲ့ အတူတူပဲ |

အသုံးများတဲ့ flag တွေ —

| Flag | အဓိပ္ပာယ် |
|---|---|
| `LOAD_LIBRARY_SEARCH_SYSTEM32` (0x800) | System32 ထဲမှာပဲ ရှာ။ Windows DLL တွေအတွက် အလုံခြုံဆုံး |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` (0x200) | ကိုယ့် .exe ရှိတဲ့ folder ထဲမှာပဲ ရှာ |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` (0x100) | Load လုပ်မယ့် DLL ရှိတဲ့ folder ထဲမှာ သူ့မှီခို DLL တွေကို ရှာ (path အပြည့်ပေးမှ အလုပ်လုပ်တယ်) |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` (0x400) | `AddDllDirectory` နဲ့ ကိုယ်ထည့်ထားတဲ့ folder တွေထဲမှာ ရှာ |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` (0x1000) | Application dir + System32 + user dir တွေ ပေါင်းရှာ။ PATH နဲ့ current directory မပါဘူး |
| `LOAD_WITH_ALTERED_SEARCH_PATH` (0x8) | ခေတ်ဟောင်းနည်း — DLL ရှိတဲ့ folder ကနေ စရှာတယ်။ အသစ်ရေးရင် SEARCH flag တွေပဲ သုံးသင့်တယ် |
| `LOAD_LIBRARY_AS_DATAFILE` (0x2) | Execute မလုပ်ဘဲ data အနေနဲ့ပဲ map လုပ်။ Resource ဖတ်ဖို့ |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` (0x20) | AS_DATAFILE လိုပဲ ဒါပေမယ့် resource section ကို ပုံမှန် image လို ပြင်ပေးထားတယ် |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` (0x80) | Microsoft လက်မှတ်ထိုးထားတဲ့ DLL ပဲ load ခွင့်ပြု |

Search flag တစ်ခုခု သုံးလိုက်ရင် current directory နဲ့ PATH ကို မရှာတော့ဘူး — အဲဒါက လုံခြုံရေးရဲ့ အဓိကအချက်ပဲ။ တိုက်ခိုက်သူက current directory ထဲ DLL အတု ထည့်ထားလည်း load မမိတော့ဘူး။

## Values

**[dwFlags (LOAD_*) Values →](/gwapi/api/loadlibraryexw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW (NT ဆို NtCreateFile/NtOpenFile)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **Section** | memory အပိုင်းတစ်ခု မျှသုံးဖို့ ပစ္စည်း။ ဖိုင်ကို memory လို map လုပ်တာ၊ process အချင်းချင်း data မျှတာ ဒါနဲ့လုပ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `HMODULE`၊ ကျရင် `NULL` နဲ့ `GetLastError()`။ Error code တွေက `LoadLibraryW` နဲ့ အတူတူပဲ — 126 (ရှာမတွေ့), 193 (format / bit မတူ), 1114 (DllMain ကျတာ)။

`LOAD_LIBRARY_AS_DATAFILE` နဲ့ load ထားရင်တော့ ပြန်ရတဲ့ handle ရဲ့ အောက်ခြေ bit တွေမှာ အမှတ်အသား ပါလာတယ်။ ဒါကြောင့် အဲဒီ handle ကို base address လို့ ယူဆပြီး တိုက်ရိုက်သုံးလို့မရဘူး။ သုံးပြီးရင် `FreeLibrary` နဲ့ပဲ ပြန်ပိတ်ရတယ်။

## Example

```c
/* System32 ထဲကပဲ ရှာ — DLL အတု ဝင်လာစရာ မရှိ */
HMODULE h = LoadLibraryExW(L"winhttp.dll", NULL,
                           LOAD_LIBRARY_SEARCH_SYSTEM32);
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* ... GetProcAddress(h, "...") ... */

FreeLibrary(h);
```


## Malicious usage

**Attacker view** — DLL Sideloading (T1574.002) နဲ့ Search Order Hijacking (T1574.001) မှာ LoadLibraryW လိုပဲ သုံးပေမဲ့ ဒီ API က flag ပိုစုံတယ်။ တိုက်ခိုက်သူတွေက flag တွေကို အသုံးချပြီး DLL ကို သူတို့ထားတဲ့နေရာကနေ အရင်ရှာအောင် လုပ်တာ၊ ဒါမှမဟုတ် data file အနေနဲ့ load လုပ်ပြီး စစ်ဆေးတဲ့ tool တွေကို လှည့်စားတာ (T1036 Masquerading နဲ့ တွဲသုံးတတ်တယ်) မျိုး လုပ်ကြတယ်။ Reflective loading loader တွေကလည်း dependency DLL တွေကို ဒီ API နဲ့ ဆက်ဆွဲကြတယ်။

**Defender view** — Sysmon Event ID 7 (ImageLoad) မှာ user folder / Temp ကနေ load ဖြစ်တဲ့ DLL၊ signature မရှိတဲ့ DLL တွေကို စောင့်ကြည့်ပါ။ CodeIntegrity log မှာ unsigned image load တွေလည်း ပေါ်တတ်တယ်။

Defense — ကိုယ့် program မှာတော့ ဒီ API ရဲ့ `LOAD_LIBRARY_SEARCH_SYSTEM32` / `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` flag တွေကို သုံးပြီး ရှာတဲ့နေရာကို တင်းတင်းကျပ်ကျပ် ကန့်သတ်ထားပါ၊ မလိုရင် current directory ကနေ လုံးဝ မရှာအောင် လုပ်ပါ။
