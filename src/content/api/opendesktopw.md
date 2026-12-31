---
name: OpenDesktopW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ရှိပြီးသား desktop တစ်ခုကို နာမည်နဲ့ ဖွင့်ပြီး handle
  ယူတာ။ CreateDesktopW က အသစ်ဆောက်တာ, ဒါက ရှိပြီးသားကို ဖွင့်တာ —
  ဥပမာ ပုံမှန် “Default” desktop ဒါမှမဟုတ် login screen ရဲ့
  “Winlogon” desktop။
why_use: >-
  တခြား desktop ပေါ်မှာ window ဆောက်ချင်, အဲဒီ desktop ကို
  SwitchDesktop နဲ့ ပြောင်းပြချင်, ဒါမှမဟုတ် သူ့ပေါ်က window တွေ
  စာရင်းကောက်ချင်ရင် အရင် ဒီ API နဲ့ handle ယူရတယ်။
related: [CreateDesktopW, SetThreadDesktop, GetThreadDesktop, OpenWindowStationW]
pitfalls:
  - "လက်ရှိ window station ထဲက desktop ပဲ ဖွင့်လို့ရတယ်။ တခြား window station ထဲက desktop လိုချင်ရင် အရင် OpenWindowStationW + SetProcessWindowStation လုပ်ရတယ်။"
  - "Winlogon desktop လို လုံခြုံတဲ့ desktop တွေက SYSTEM မဟုတ်ရင် access မပေးဘူး — ERROR_ACCESS_DENIED (5) ကျမယ်။"
  - "သုံးပြီးရင် CloseDesktop နဲ့ ပိတ်ရတယ် (CloseHandle မဟုတ်ဘူး)။ GetThreadDesktop က ရတဲ့ handleတော့ မပိတ်ရဘူး — ဒီ API က ရတာပဲ ပိတ်ရတယ်။"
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

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszDesktop | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်ချင်တဲ့ desktop နာမည် (ဥပမာ `L"Default"`, `L"Winlogon"`)။ Case မခွဲဘူး |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` ဒါမှမဟုတ် `DF_ALLOWOTHERACCOUNTHOOK` |
| fInherit | <span class="sal sal-in">[in]</span> | BOOL | Child process ကို ဒီ handle ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | ဘာလုပ်ခွင့်တောင်းလဲ — `DESKTOP_*` access rights (အောက်က table) |

## Values

**[dwFlags, dwDesiredAccess (DESKTOP_*) Values →](/gwapi/api/opendesktopw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HDESK`** — desktop ရဲ့ handle။ အမျိုးအစား: desktop handle။ သုံးပြီးရင် `CloseDesktop` နဲ့ ပိတ်ရတယ် — `CloseHandle` မဟုတ်ဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — window station လက်မှတ်ကို desktop နေရာမှာ ပေးရင် error ကျတယ်။
- လိုတဲ့အခွင့်: `dwDesiredAccess` မှာ တောင်းထားတဲ့ DESKTOP_* rights တွေပဲ ရတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop handle ရဲ့ type နာမည် |
| `ACCESS_MASK` | Access rights စုထားတဲ့ 32-bit နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = မှန်၊ `FALSE` = မှား |
| **Desktop** | Window တွေ ထားတဲ့ သီးခြား စားပွဲခုံ။ တစ်ချိန်မှာ တစ်ခုပဲ မြင်ရတယ် |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း။ Desktop တိုင်းက window station တစ်ခုထဲမှာ ရှိတယ် |
| **Access rights** | handle ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `HDESK` handle။ ကျရင် `NULL` — desktop မရှိရင် `ERROR_FILE_NOT_FOUND` (2), access မရရင် `ERROR_ACCESS_DENIED` (5)။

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
