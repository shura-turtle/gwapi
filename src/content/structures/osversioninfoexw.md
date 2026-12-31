---
name: OSVERSIONINFOEXW
header: winnt.h (Windows.h)
summary: >-
  Windows version အချက်အလက် — RtlGetVersion က အမှန်အတိုင်း ဖြည့်ပေးတယ်။
related: [RtlGetVersion, GetVersionExW, VerifyVersionInfoW]
last_updated: "2026-12-31"
---

GetVersionExW က app manifest မပါရင် Windows 8 (6.2) လို့ လိမ်ပြောတယ် — RtlGetVersion (ntdll) က တကယ့် version ကို ပေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _OSVERSIONINFOEXW {
  DWORD dwOSVersionInfoSize;
  DWORD dwMajorVersion;
  DWORD dwMinorVersion;
  DWORD dwBuildNumber;
  DWORD dwPlatformId;
  WCHAR szCSDVersion[128];
  WORD  wServicePackMajor;
  WORD  wServicePackMinor;
  WORD  wSuiteMask;
  BYTE  wProductType;
  BYTE  wReserved;
} OSVERSIONINFOEXW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwOSVersionInfoSize` | DWORD | sizeof ထားရမယ် |
| `dwMajorVersion / dwMinorVersion` | DWORD | Windows 10/11 = 10.0၊ Windows 7 = 6.1 |
| `dwBuildNumber` | DWORD | Build နံပါတ် — Windows 11 က 22000+ |
| `wProductType` | BYTE | VER_NT_WORKSTATION (1) / VER_NT_SERVER (3) |
| `szCSDVersion` | WCHAR[128] | Service pack စာသား |

## Pitfalls (သတိထားစရာ)

- Windows 11 ကို major version နဲ့ ခွဲလို့ မရဘူး — build number 22000+ ကို ကြည့်ရတယ်။
- Version စစ်တာထက် feature ရှိမရှိ စစ်တာ (API ရှိလား) က ပိုစိတ်ချရတယ်။
