---
name: GetProcessWindowStation
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ခေါ်တဲ့ process လက်ရှိ ချိတ်ထားတဲ့ window station ရဲ့ လက်မှတ်နံပါတ်
  (handle) ကို ယူတာ။ User program ဆိုရင် ပုံမှန် WinSta0, service
  ဆိုရင် သီးခြား non-interactive window station ဖြစ်မယ်။
why_use: >-
  Window station မပြောင်းခင် မူလဟာကို မှတ်ထားဖို့ (SetProcessWindowStation
  နဲ့ ပြန်ချိတ်လို့ရအောင်), ဒါမှမဟုတ် လက်ရှိ window station နာမည်ကို
  GetUserObjectInformationW နဲ့ မေးဖို့ သုံးတယ်။
related: [SetProcessWindowStation, OpenWindowStationW, CreateWindowStationW, GetUserObjectInformationW]
pitfalls:
  - "ပြန်ရတဲ့ လက်မှတ်နံပါတ်ကို CloseWindowStation မလုပ်ရဘူး — Windows က ပိုင်တဲ့ လက်မှတ်နံပါတ်, ကိုယ် ဖွင့်ထားတာ မဟုတ်ဘူး။"
  - "နာမည် သိချင်ရင် ဒီ လက်မှတ်နံပါတ်ကို GetUserObjectInformationW (UOI_NAME) မှာ ပေးမေးရတယ် — ဒီ API က နာမည် မပေးဘူး။"
keywords: [get process window station, လက်ရှိ window station, HWINSTA, WinSta0 စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA GetProcessWindowStation(void);
```

## Parameter များ

Parameter မရှိဘူး — ခေါ်တဲ့ process ရဲ့ window station ကိုပဲ ပြန်ပေးတယ်။

## တန်ဖိုးများ

**[WINSTA_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getprocesswindowstation/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HWINSTA`** — process ရဲ့ window station လက်မှတ်နံပါတ်။ အမျိုးအစား: window station handle။ **မပိတ်ရဘူး** — Windows က ပိုင်တယ်, `CloseWindowStation` ခေါ်စရာ မလိုဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဒါကို desktop နေရာမှာ သုံးလို့ မရဘူး။
- သုံးလို့ရတဲ့နေရာ: GetUserObjectInformationW, SetProcessWindowStation (မူလ ပြန်ချိတ်ဖို့), EnumDesktopsW စသည်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWINSTA` | Window station လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| **Window station** | Desktop တွေ + clipboard + global atom တွေ စုထားတဲ့ အခန်း။ Process တစ်ခုက တစ်ခုနဲ့ပဲ ချိတ်ထားတယ် |
| **WinSta0** | Logon လုပ်ထားတဲ့ user ရဲ့ interactive window station နာမည် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ ကျရင် ဒါ ပြန်ရတယ် |

## Return value

အောင်မြင်ရင် window station ရဲ့ `HWINSTA` လက်မှတ်နံပါတ် (မပိတ်ရဘူး)။ ကျရင် `NULL`။

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hWinSta = GetProcessWindowStation();
if (!hWinSta) { printf("fail: %lu\n", GetLastError()); return 1; }

WCHAR name[256];
DWORD needed = 0;
if (GetUserObjectInformationW(hWinSta, UOI_NAME, name, sizeof(name), &needed))
    wprintf(L"window station: %s\n", name);   /* user program ဆိုရင် "WinSta0" */
/* CloseWindowStation(hWinSta) မလုပ်နဲ့ */
```
