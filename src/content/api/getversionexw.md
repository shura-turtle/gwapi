---
name: GetVersionExW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Windows version နံပါတ် (major/minor/build) ပေးတာ။ ဒါပေမဲ့
  Windows 8.1 ကတည်းက deprecated ဖြစ်ပြီး တန်ဖိုးအမှန် မပေးတော့ဘူး။
  A version က GetVersionExA။
why_use: >-
  အဟောင်း code တွေမှာ Windows version စစ်ဖို့ သုံးခဲ့တာ။
  အခု code အသစ်မှာ မသုံးသင့်တော့ဘူး — အောက်က pitfall ကြည့်။
related: [GetSystemInfo, IsWow64Process]
pitfalls:
  - "Manifest မှာ supportedOS မကြေညာထားရင် Windows 10/11 မှာတောင် 6.2 (Windows 8) လို့ လိမ်ပြောတယ်။ Version အမှန် လိုရင် RtlGetVersion (ntdll.dll) သုံး၊ ဒါမှမဟုတ် VersionHelpers ရဲ့ IsWindows10OrGreater() လို စစ်ဆေးမှုတွေ သုံး။"
  - "မခေါ်ခင် dwOSVersionInfoSize ကို sizeof(OSVERSIONINFOW) လို့ သတ်မှတ်ရတယ်။ မေ့ရင် ကျတယ်။"
  - "Version နံပါတ်နဲ့ feature ရှိမရှိ မဆုံးဖြတ်နဲ့။ လိုတဲ့ API/function ရှိမရှိ တိုက်ရိုက် စစ်တာ ပိုမှန်တယ်။"
keywords: [get version, GetVersionExA, windows version, version စစ်, deprecated]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetVersionExW(
  LPOSVERSIONINFOW lpVersionInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpVersionInfo | <span class="sal sal-inout">[in, out]</span> | LPOSVERSIONINFOW | Version အချက်အလက် လက်ခံမယ့် struct။ မခေါ်ခင် `dwOSVersionInfoSize = sizeof(OSVERSIONINFOW)` လုပ်ထားရမယ် |

အရေးကြီးတဲ့ field တွေ — `dwMajorVersion`, `dwMinorVersion`, `dwBuildNumber`, `dwPlatformId`, `szCSDVersion` (service pack စာသား)။ ပိုအသေးစိတ် လိုရင် `OSVERSIONINFOEXW` သုံးလို့ရတယ်။

## Values

**[dwPlatformId, wProductType, wSuiteMask Values →](/gwapi/api/getversionexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()` — `dwOSVersionInfoSize` မှားရင် `ERROR_INVALID_PARAMETER` (87)။

## Example

```c
OSVERSIONINFOW vi;
vi.dwOSVersionInfoSize = sizeof(vi);
if (GetVersionExW(&vi))
    printf("version %lu.%lu build %lu\n",
           vi.dwMajorVersion, vi.dwMinorVersion,
           vi.dwBuildNumber);
/* သတိ: manifest မရှိရင် ဒီတန်ဖိုးက 6.2 မှာ ရပ်နေနိုင်တယ် */
```
