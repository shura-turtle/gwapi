---
name: CreateWindowStationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window station အသစ် ဖန်တီးတာ။ Window station ဆိုတာ desktop တွေ,
  clipboard, global atom တွေ စုထားတဲ့ အခန်းတစ်ခန်း — process တိုင်းက
  window station တစ်ခုနဲ့ ချိတ်ထားတယ်။ User logon လုပ်ရင် “WinSta0”
  ဆိုတဲ့ interactive window station ရတယ်, service တွေကတော့ သီးခြား
  non-interactive window station တွေ ရတယ်။ ဆောက်လိုက်တာနဲ့ ခေါ်တဲ့
  process ကို အဲဒီ window station နဲ့ ချိတ်ပေးတယ်။
why_use: >-
  Program တစ်ခုကို user ရဲ့ desktop/clipboard ကနေ လုံးဝ ခွဲထားချင်ရင်
  (sandbox, service isolation) သီးခြား window station ဆောက်ပြီး အဲဒီထဲမှာ
  desktop ဆောက်, program ကို အဲဒီထဲ run ခိုင်းတယ်။
related: [OpenWindowStationW, GetProcessWindowStation, SetProcessWindowStation, CreateDesktopW]
pitfalls:
  - "နာမည် ပေးပြီး ဆောက်ချင်ရင် Administrators group ဝင်ဖြစ်ရမယ်။ နာမည် NULL/အလွတ် ပေးရင် Windows က logon session နံပါတ်နဲ့ နာမည် ကိုယ်တိုင် ဆောက်ပေးတယ် — ပုံမှန် program တွေက ဒီလိုပဲ လုပ်တယ်။"
  - "နာမည် ရှိပြီးသား window station ဆိုရင် CWF_CREATE_ONLY မပါရင် ရှိပြီးသားကိုပဲ ဖွင့်ပေးတယ်။ အသစ်ပဲ ဆောက်ချင်ရင် CWF_CREATE_ONLY ထည့်ပါ — ရှိပြီးသားဆိုရင် ကျမယ်။"
  - "lpsa ကို NULL ပေးရင် window station (နဲ့ သူ့ထဲက desktop တွေ) ကို user အကုန် GENERIC_ALL access ရတဲ့ security descriptor ပေးလိုက်တယ် — လုံခြုံရေး အတွက် ဆိုရင် ကိုယ်ပိုင် security descriptor သတ်မှတ်ပါ။"
  - "သုံးပြီးရင် CloseWindowStation နဲ့ ပိတ်ရတယ် (CloseHandle မဟုတ်ဘူး)။"
  - "ဆောက်လိုက်တာနဲ့ process က window station အသစ်နဲ့ ချိတ်သွားတယ် — မူလ window station ကို GetProcessWindowStation နဲ့ အရင် မှတ်ထားပါ။"
keywords: [create window station, window station အသစ်, HWINSTA, WinSta0, WINSTA_CREATEDESKTOP, isolation]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA CreateWindowStationW(
  LPCWSTR               lpwinsta,
  DWORD                 dwFlags,
  ACCESS_MASK           dwDesiredAccess,
  LPSECURITY_ATTRIBUTES lpsa
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpwinsta | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Window station နာမည်။ Case မခွဲဘူး, backslash ပါလို့ မရဘူး။ `NULL`/အလွတ် ဆိုရင် Windows က နာမည် ဆောက်ပေးတယ်။ နာမည် ပေးချင်ရင် admin ဖြစ်ရမယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` ဒါမှမဟုတ် `CWF_CREATE_ONLY` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | ဘာလုပ်ခွင့်တောင်းလဲ — `WINSTA_*` access rights (အောက်က table) |
| lpsa | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security သတ်မှတ်ချက် + child process ကို handle ဆက်ပေးမလား။ `NULL` ဆိုရင် user အကုန် GENERIC_ALL ရတယ် (သတိထား) |

## Values

**[dwFlags, dwDesiredAccess (WINSTA_*), Generic rights Values →](/gwapi/api/createwindowstationw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HWINSTA`** — window station ရဲ့ handle။ အမျိုးအစား: window station handle။ သုံးပြီးရင် `CloseWindowStation` နဲ့ ပိတ်ရတယ် — `CloseHandle` မဟုတ်ဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — desktop လက်မှတ်ကို window station နေရာမှာ ပေးရင် error ကျတယ်။
- လိုတဲ့အခွင့်: `dwDesiredAccess` မှာ တောင်းထားတဲ့ WINSTA_* rights တွေပဲ ရတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWINSTA` | Window station handle ရဲ့ type နာမည် |
| `ACCESS_MASK` | Access rights စုထားတဲ့ 32-bit နံပါတ် |
| **Window station** | Desktop တွေ + clipboard + global atom တွေ စုထားတဲ့ အခန်း။ Process တစ်ခုက တစ်ခုနဲ့ပဲ ချိတ်ထားတယ် |
| **WinSta0** | Logon လုပ်ထားတဲ့ user ရဲ့ interactive window station နာမည်။ မြင်ရတဲ့ desktop က ဒီထဲမှာ ရှိတယ် |
| **Desktop** | Window တွေ ထားတဲ့ စားပွဲခုံ။ Window station တစ်ခုထဲမှာ desktop အများကြီး ရှိနိုင်တယ် |
| **Global atom** | Window class နာမည် စတာတွေ မှတ်ထားတဲ့ မျှဝေစာရင်း |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `HWINSTA` handle, process က အဲဒီ window station နဲ့ ချိတ်သွားတယ်။ နာမည် ရှိပြီးသားနဲ့ `CWF_CREATE_ONLY` မပါရင် ရှိပြီးသားရဲ့ handle ပြန်ရတယ်။ ကျရင် `NULL`။

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hOld = GetProcessWindowStation();  /* မူလ မှတ်ထား (မပိတ်ရ) */
HWINSTA hNew = CreateWindowStationW(NULL, 0, WINSTA_ALL_ACCESS, NULL);
if (!hNew) { printf("fail: %lu\n", GetLastError()); return 1; }
/* process က အခု window station အသစ်နဲ့ ချိတ်ထားတယ် */
/* ... CreateDesktopW နဲ့ ဒီထဲမှာ desktop ဆောက် ... */
SetProcessWindowStation(hOld);
CloseWindowStation(hNew);
```
