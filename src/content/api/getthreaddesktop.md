---
name: GetThreadDesktop
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Thread တစ်ခု လက်ရှိ ဘယ် desktop ပေါ်မှာ ရှိလဲ ဆိုတဲ့ လက်မှတ်နံပါတ်
  (handle) ကို ယူတာ။ ပုံမှန် ကိုယ့် thread အတွက်
  GetThreadDesktop(GetCurrentThreadId()) လို့ ခေါ်တယ်။
why_use: >-
  Desktop မပြောင်းခင် မူလ desktop ကို မှတ်ထားဖို့ (ပြန်သွားလို့ရအောင်),
  ဒါမှမဟုတ် လက်ရှိ desktop နာမည်ကို GetUserObjectInformationW နဲ့
  မေးဖို့ သုံးတယ်။
related: [SetThreadDesktop, CreateDesktopW, OpenDesktopW, GetUserObjectInformationW]
pitfalls:
  - "ပြန်ရတဲ့ လက်မှတ်နံပါတ်ကို CloseDesktop မလုပ်ရဘူး — Windows က ပိုင်တဲ့ လက်မှတ်နံပါတ်, ကိုယ် ဖွင့်ထားတာ မဟုတ်ဘူး။"
  - "ဒီ လက်မှတ်နံပါတ်ကို GetUserObjectInformationW / SetThreadDesktop လိုနေရာတွေမှာ သုံးလို့ရတယ်, ဒါပေမယ့် သူ့မှာ ပါတဲ့ access rights က Windows သတ်မှတ်ထားတဲ့အတိုင်းပဲ — ကိုယ် တောင်းလို့ မရဘူး။"
keywords: [get thread desktop, လက်ရှိ desktop, HDESK, current desktop, desktop မှတ်ထား]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK GetThreadDesktop(
  DWORD dwThreadId
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| dwThreadId | DWORD | Desktop မေးချင်တဲ့ thread ရဲ့ နံပါတ် (TID)။ ကိုယ့် thread ဆိုရင် `GetCurrentThreadId()` |

## တန်ဖိုးများ

**[DESKTOP_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getthreaddesktop/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return `HDESK`** — thread ရဲ့ desktop လက်မှတ်နံပါတ်။ အမျိုးအစား: desktop handle။ **မပိတ်ရဘူး** — Windows က ပိုင်တယ်, `CloseDesktop` ခေါ်စရာ မလိုဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဒါကို window station နေရာမှာ သုံးလို့ မရဘူး။
- သုံးလို့ရတဲ့နေရာ: GetUserObjectInformationW, SetThreadDesktop, GetUserObjectSecurity စသည်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| `DWORD` | 32-bit အပေါင်းကိန်း။ Thread နံပါတ် (TID) မှာ သုံးတယ် |
| **Thread** | Process ထဲက အလုပ်လုပ်တဲ့ လမ်းကြောင်း တစ်ခု။ Desktop က thread တစ်ခုချင်းစီမှာ သီးခြား ရှိတယ် |
| **Desktop** | Window တွေ ထားတဲ့ သီးခြား စားပွဲခုံ။ ပုံမှန် နာမည်က “Default” |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ ကျရင် ဒါ ပြန်ရတယ် |

## Return value

အောင်မြင်ရင် desktop ရဲ့ `HDESK` လက်မှတ်နံပါတ် (မပိတ်ရဘူး)။ ကျရင် `NULL` — thread နံပါတ် မှားနေရင် ကျတတ်တယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = GetThreadDesktop(GetCurrentThreadId());
if (!hDesk) { printf("fail: %lu\n", GetLastError()); return 1; }

WCHAR name[256];
DWORD needed = 0;
if (GetUserObjectInformationW(hDesk, UOI_NAME, name, sizeof(name), &needed))
    wprintf(L"current desktop: %s\n", name);   /* ပုံမှန် "Default" */
/* CloseDesktop(hDesk) မလုပ်နဲ့ */
```
