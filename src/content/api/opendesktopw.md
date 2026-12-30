---
name: OpenDesktopW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ရှိပြီးသား desktop တစ်ခုကို နာမည်နဲ့ ဖွင့်ပြီး လက်မှတ်နံပါတ် (handle)
  ယူတာ။ CreateDesktopW က အသစ်ဆောက်တာ, ဒါက ရှိပြီးသားကို ဖွင့်တာ —
  ဥပမာ ပုံမှန် “Default” desktop ဒါမှမဟုတ် login screen ရဲ့
  “Winlogon” desktop။
why_use: >-
  တခြား desktop ပေါ်မှာ window ဆောက်ချင်, အဲဒီ desktop ကို
  SwitchDesktop နဲ့ ပြောင်းပြချင်, ဒါမှမဟုတ် သူ့ပေါ်က window တွေ
  စာရင်းကောက်ချင်ရင် အရင် ဒီ API နဲ့ လက်မှတ်နံပါတ် ယူရတယ်။
related: [CreateDesktopW, SetThreadDesktop, GetThreadDesktop, OpenWindowStationW]
pitfalls:
  - "လက်ရှိ window station ထဲက desktop ပဲ ဖွင့်လို့ရတယ်။ တခြား window station ထဲက desktop လိုချင်ရင် အရင် OpenWindowStationW + SetProcessWindowStation လုပ်ရတယ်။"
  - "Winlogon desktop လို လုံခြုံတဲ့ desktop တွေက SYSTEM မဟုတ်ရင် access မပေးဘူး — ERROR_ACCESS_DENIED (5) ကျမယ်။"
  - "သုံးပြီးရင် CloseDesktop နဲ့ ပိတ်ရတယ် (CloseHandle မဟုတ်ဘူး)။ GetThreadDesktop က ရတဲ့ လက်မှတ်နံပါတ်တော့ မပိတ်ရဘူး — ဒီ API က ရတာပဲ ပိတ်ရတယ်။"
  - "ဖွင့်ရုံနဲ့ ကိုယ့် thread က အဲဒီ desktop ပေါ် မရောက်သွားဘူး။ ရောက်ချင်ရင် SetThreadDesktop, မြင်ရအောင် ပြချင်ရင် SwitchDesktop သီးခြား ခေါ်ရတယ်။"
keywords: [open desktop, Default desktop, Winlogon desktop, HDESK, desktop ဖွင့်, DESKTOP_SWITCHDESKTOP]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK OpenDesktopW(
  LPCWSTR     lpszDesktop,
  DWORD       dwFlags,
  BOOL        fInherit,
  ACCESS_MASK dwDesiredAccess
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpszDesktop | LPCWSTR | ဖွင့်ချင်တဲ့ desktop နာမည် (ဥပမာ `L"Default"`, `L"Winlogon"`)။ Case မခွဲဘူး |
| dwFlags | DWORD | `0` ဒါမှမဟုတ် `DF_ALLOWOTHERACCOUNTHOOK` |
| fInherit | BOOL | Child process ကို ဒီ လက်မှတ်နံပါတ် ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwDesiredAccess | ACCESS_MASK | ဘာလုပ်ခွင့်တောင်းလဲ — `DESKTOP_*` access rights (အောက်က table) |

## တန်ဖိုးများ

**[dwFlags, dwDesiredAccess (DESKTOP_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/opendesktopw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HDESK`** — desktop ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: desktop handle။ သုံးပြီးရင် `CloseDesktop` နဲ့ ပိတ်ရတယ် — `CloseHandle` မဟုတ်ဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — window station လက်မှတ်ကို desktop နေရာမှာ ပေးရင် error ကျတယ်။
- လိုတဲ့အခွင့်: `dwDesiredAccess` မှာ တောင်းထားတဲ့ DESKTOP_* rights တွေပဲ ရတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| `ACCESS_MASK` | Access rights စုထားတဲ့ 32-bit နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = မှန်၊ `FALSE` = မှား |
| **Desktop** | Window တွေ ထားတဲ့ သီးခြား စားပွဲခုံ။ တစ်ချိန်မှာ တစ်ခုပဲ မြင်ရတယ် |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း။ Desktop တိုင်းက window station တစ်ခုထဲမှာ ရှိတယ် |
| **Access rights** | လက်မှတ်နံပါတ် ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `HDESK` လက်မှတ်နံပါတ်။ ကျရင် `NULL` — desktop မရှိရင် `ERROR_FILE_NOT_FOUND` (2), access မရရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = OpenDesktopW(L"Default", 0, FALSE,
                           DESKTOP_ENUMERATE | DESKTOP_READOBJECTS);
if (!hDesk) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... EnumDesktopWindows(hDesk, ...) ... */
CloseDesktop(hDesk);
```
