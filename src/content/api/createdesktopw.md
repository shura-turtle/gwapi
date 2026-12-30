---
name: CreateDesktopW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Desktop အသစ် ဖန်တီးတာ။ Desktop ဆိုတာ window တွေ ထားတဲ့ စားပွဲခုံ
  တစ်ခုလို — ပုံမှန် user က “Default” desktop တစ်ခုပဲ မြင်ရတယ်, ဒါပေမယ့်
  Winlogon က login screen အတွက် သီးခြား desktop သုံးသလို ကိုယ်လည်း
  သီးခြား desktop ဆောက်လို့ရတယ်။ ဆောက်လိုက်တာနဲ့ ခေါ်တဲ့ thread ကို
  အဲဒီ desktop အသစ်ဆီ အလိုအလျောက် ပြောင်းပေးတယ်။
why_use: >-
  လုံခြုံတဲ့ password ရိုက်တဲ့ screen, kiosk mode, keylogger ကနေ ခွဲထားတဲ့
  အလုပ် စတာတွေမှာ သုံးတယ်။ တခြား desktop ပေါ်က program တွေက ဒီ
  desktop ပေါ်က window တွေကို မမြင်ရဘူး, message လည်း ပို့လို့ မရဘူး။
related: [OpenDesktopW, SetThreadDesktop, GetThreadDesktop, CreateWindowStationW]
pitfalls:
  - "ဆောက်ပြီးတာနဲ့ ခေါ်တဲ့ thread က desktop အသစ်ပေါ် ရောက်သွားတယ်။ မူလ desktop ကို GetThreadDesktop နဲ့ အရင် မှတ်ထားပြီး SetThreadDesktop နဲ့ ပြန်ပြောင်းဖို့ စီစဉ်ထားပါ — မဟုတ်ရင် ကိုယ့် window တွေ မမြင်ရတဲ့နေရာ ရောက်သွားမယ်။"
  - "Desktop နာမည်က case မခွဲဘူး, backslash (\\) ပါလို့ မရဘူး။ နာမည် ရှိပြီးသား desktop ဆိုရင် အသစ် မဆောက်ဘဲ ရှိပြီးသားကိုပဲ ဖွင့်ပေးတယ်။"
  - "သုံးပြီးရင် CloseDesktop နဲ့ ပိတ်ရတယ် (CloseHandle မဟုတ်ဘူး)။ Thread တစ်ခု သုံးနေတဲ့ desktop ကို ပိတ်လို့ မရဘူး။"
  - "Desktop အသစ်က လက်ရှိ window station ထဲမှာပဲ ဆောက်တယ်။ တခြား window station ထဲ ဆောက်ချင်ရင် အရင် SetProcessWindowStation ပြောင်းရတယ်။"
keywords: [create desktop, desktop အသစ်, HDESK, secure desktop, DESKTOP_CREATEWINDOW, desktop ဆောက်]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK CreateDesktopW(
  LPCWSTR               lpszDesktop,
  LPCWSTR               lpszDevice,
  DEVMODEW             *pDevmode,
  DWORD                 dwFlags,
  ACCESS_MASK           dwDesiredAccess,
  LPSECURITY_ATTRIBUTES lpsa
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpszDesktop | LPCWSTR | Desktop နာမည် (ဥပမာ `L"MyDesktop"`)။ Case မခွဲဘူး, backslash ပါလို့ မရဘူး |
| lpszDevice | LPCWSTR | ပုံမှန် `NULL`။ Display device နာမည် သတ်မှတ်ချင်မှသာ ပေးတယ် |
| pDevmode | DEVMODEW* | ပုံမှန် `NULL`။ Display mode (resolution စသည်) သတ်မှတ်ချင်မှသာ ပေးတယ် |
| dwFlags | DWORD | `0` ဒါမှမဟုတ် `DF_ALLOWOTHERACCOUNTHOOK` |
| dwDesiredAccess | ACCESS_MASK | ဘာလုပ်ခွင့်တောင်းလဲ — `DESKTOP_*` access rights (အောက်က table) |
| lpsa | LPSECURITY_ATTRIBUTES | Security သတ်မှတ်ချက် + child process ကို လက်မှတ်နံပါတ် ဆက်ပေးမလား။ ပုံမှန် `NULL` |

## တန်ဖိုးများ

**[dwFlags, dwDesiredAccess (DESKTOP_*), Generic rights တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/createdesktopw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HDESK`** — desktop ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: desktop handle။ သုံးပြီးရင် `CloseDesktop` နဲ့ ပိတ်ရတယ် — `CloseHandle` မဟုတ်ဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — window station လက်မှတ်ကို desktop နေရာမှာ ပေးရင် error ကျတယ်။
- လိုတဲ့အခွင့်: `dwDesiredAccess` မှာ တောင်းထားတဲ့ DESKTOP_* rights တွေပဲ ရတယ်။ တောင်းမထားတာ လုပ်လို့ မရဘူး။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| `ACCESS_MASK` | Access rights စုထားတဲ့ 32-bit နံပါတ် (DWORD နဲ့ အရွယ် တူတယ်) |
| `LPCWSTR` | Unicode စာသား (W = wide) ရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| **Desktop** | Window တွေ ထားတဲ့ သီးခြား စားပွဲခုံ။ တစ်ချိန်မှာ တစ်ခုပဲ မြင်ရတယ်, input လည်း မြင်ရတဲ့ desktop ကပဲ ရတယ် |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း။ Desktop တိုင်းက window station တစ်ခုထဲမှာ ရှိတယ် |
| **Access rights** | လက်မှတ်နံပါတ် ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ |
| **Hook** | Window message / keyboard input ကို ကြားဖြတ် ကြည့်တဲ့ နည်းလမ်း |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `HDESK` လက်မှတ်နံပါတ်, ခေါ်တဲ့ thread က အဲဒီ desktop ပေါ် ရောက်သွားတယ်။ နာမည် ရှိပြီးသားဆိုရင် ရှိပြီးသား desktop ရဲ့ လက်မှတ်နံပါတ် ပြန်ရတယ်။ ကျရင် `NULL` — အများဆုံးက access မရတာ (`ERROR_ACCESS_DENIED` 5)။

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hOld = GetThreadDesktop(GetCurrentThreadId());  /* မူလ desktop မှတ်ထား */
HDESK hNew = CreateDesktopW(L"MyDesktop", NULL, NULL, 0,
                            DESKTOP_CREATEWINDOW | DESKTOP_SWITCHDESKTOP |
                            DESKTOP_ENUMERATE | DESKTOP_READOBJECTS |
                            DESKTOP_WRITEOBJECTS, NULL);
if (!hNew) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ဒီ thread က အခု MyDesktop ပေါ်မှာ ရှိတယ် — window ဆောက်လို့ရပြီ */
/* ... အလုပ်ပြီး ... */
SetThreadDesktop(hOld);      /* မူလ desktop ပြန်သွား (window မရှိသေးခင်) */
CloseDesktop(hNew);
```
