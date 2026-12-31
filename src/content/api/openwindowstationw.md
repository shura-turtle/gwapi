---
name: OpenWindowStationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ရှိပြီးသား window station တစ်ခုကို နာမည်နဲ့ ဖွင့်ပြီး handle
  (handle) ယူတာ။ အသုံးအများဆုံးက “WinSta0” — logon လုပ်ထားတဲ့ user ရဲ့
  interactive window station, မြင်ရတဲ့ desktop က အဲဒီထဲမှာ ရှိတယ်။
why_use: >-
  Service က session 0 ကနေ user ရဲ့ WinSta0 ထဲက desktop ပေါ်မှာ window
  ပြချင်ရင် အရင် ဒီ API နဲ့ window station ဖွင့်, SetProcessWindowStation
  နဲ့ ချိတ်, ပြီးမှ desktop ဖွင့်ရတယ်။
related: [CreateWindowStationW, GetProcessWindowStation, SetProcessWindowStation, OpenDesktopW]
pitfalls:
  - "လက်ရှိ session ထဲက window station ပဲ ဖွင့်လို့ရတယ်။ တခြား session ရဲ့ WinSta0 ကို ဒီ API နဲ့ တိုက်ရိုက် ဖွင့်လို့ မရဘူး — အဲဒီ session ထဲမှာ process စဖို့ WTSQueryUserToken + CreateProcessAsUserW လိုတယ်။"
  - "ဖွင့်ရုံနဲ့ process က အဲဒီ window station နဲ့ မချိတ်သွားဘူး။ ချိတ်ချင်ရင် SetProcessWindowStation သီးခြား ခေါ်ရတယ်။"
  - "သုံးပြီးရင် CloseWindowStation နဲ့ ပိတ်ရတယ် (CloseHandle မဟုတ်ဘူး)။ GetProcessWindowStation က ရတာတော့ မပိတ်ရဘူး။"
  - "WinSta0 ကို ဖွင့်ခွင့်က logon လုပ်ထားတဲ့ user နဲ့ SYSTEM မှာပဲ ပုံမှန် ရှိတယ်။ တခြား account က ဖွင့်ရင် ERROR_ACCESS_DENIED (5) ကျမယ်။"
keywords: [open window station, WinSta0, HWINSTA, window station ဖွင့်, interactive window station]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA OpenWindowStationW(
  LPCWSTR     lpszWinSta,
  BOOL        fInherit,
  ACCESS_MASK dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszWinSta | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်ချင်တဲ့ window station နာမည် (ဥပမာ `L"WinSta0"`)။ Case မခွဲဘူး |
| fInherit | <span class="sal sal-in">[in]</span> | BOOL | Child process ကို ဒီ handle ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | ဘာလုပ်ခွင့်တောင်းလဲ — `WINSTA_*` access rights (အောက်က table) |

## Values

**[dwDesiredAccess (WINSTA_*) Values →](/gwapi/api/openwindowstationw/values/)**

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
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = မှန်၊ `FALSE` = မှား |
| **Window station** | Desktop တွေ + clipboard + global atom တွေ စုထားတဲ့ အခန်း |
| **WinSta0** | Logon လုပ်ထားတဲ့ user ရဲ့ interactive window station နာမည် |
| **Session** | Logon တစ်ခုစာ သီးခြား အခန်း။ Window station က session တစ်ခုထဲမှာပဲ ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `HWINSTA` handle။ ကျရင် `NULL` — မရှိရင် `ERROR_FILE_NOT_FOUND` (2), access မရရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hWinSta = OpenWindowStationW(L"WinSta0", FALSE,
                                     WINSTA_ENUMDESKTOPS |
                                     WINSTA_READATTRIBUTES);
if (!hWinSta) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... EnumDesktopsW(hWinSta, ...) ... */
CloseWindowStation(hWinSta);
```
