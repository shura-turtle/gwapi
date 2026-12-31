---
name: GetUserObjectInformationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Desktop ဒါမှမဟုတ် window station တစ်ခုရဲ့ အချက်အလက် မေးတာ —
  နာမည်, အမျိုးအစား, ပိုင်ရှင် user ရဲ့ SID, flag တွေ စသည်။
  ဘာမေးမလဲ ဆိုတာ UOI_* နံပါတ်နဲ့ ရွေးရတယ်။
why_use: >-
  လက်ရှိ desktop/window station နာမည် သိချင်တာ (Default လား WinSta0
  လား), desktop က input ရနေလား စစ်တာ, object ပိုင်ရှင် ဘယ် user လဲ
  သိချင်တာတွေမှာ သုံးတယ်။
related: [SetUserObjectInformationW, GetThreadDesktop, GetProcessWindowStation, OpenDesktopW]
pitfalls:
  - "Buffer မလောက်ရင် FALSE ပြန်ပြီး lpnLengthNeeded ထဲမှာ လိုတဲ့ အရွယ် (byte) ထည့်ပေးတယ်။ UOI_USER_SID လို အရွယ် မသေချာတဲ့ ဟာတွေမှာ အရင် တစ်ခါ မေးပြီး အရွယ်သိမှ ထပ်ခေါ်တဲ့ ပုံစံ သုံးပါ။"
  - "UOI_HEAPSIZE နဲ့ UOI_IO က Windows Vista နောက်ပိုင်းမှာပဲ ရတယ်, UOI_HEAPSIZE/UOI_IO က desktop handleနဲ့ပဲ အလုပ်လုပ်တယ် — window station ပေးရင် ကျမယ်။"
  - "UOI_USER_SID မှာ user မချိတ်ထားရင် lpnLengthNeeded က 0 ပြန်တယ် — SID မရှိဘူး လို့ အဓိပ္ပာယ်ရတယ်, error မဟုတ်ဘူး။"
  - "hObj က desktop ဒါမှမဟုတ် window station handleပဲ ဖြစ်ရမယ် — တခြား handle အမျိုးအစား ပေးရင် ကျမယ်။"
keywords: [get user object information, UOI_NAME, desktop နာမည်, window station နာမည်, UOI_FLAGS, USEROBJECTFLAGS]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserObjectInformationW(
  HANDLE  hObj,
  int     nIndex,
  PVOID   pvInfo,
  DWORD   nLength,
  LPDWORD lpnLengthNeeded
);

typedef struct _USEROBJECTFLAGS {
  BOOL  fInherit;   /* handleကို child process ဆက်ပေးမလား */
  BOOL  fReserved;  /* သိမ်းထားတာ — မသုံးနဲ့ */
  DWORD dwFlags;    /* WSF_VISIBLE စသည် */
} USEROBJECTFLAGS;
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObj | <span class="sal sal-in">[in]</span> | HANDLE | Desktop (`HDESK`) ဒါမှမဟုတ် window station (`HWINSTA`) handle |
| nIndex | <span class="sal sal-in">[in]</span> | int | ဘာမေးမလဲ — `UOI_*` တန်ဖိုး (အောက်က table) |
| pvInfo | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PVOID | အဖြေ ရေးပေးမယ့် buffer။ အမျိုးအစားက nIndex ပေါ် မူတည်တယ် |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte) |
| lpnLengthNeeded | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | လိုတဲ့/ရေးလိုက်တဲ့ အရွယ် (byte) ပြန်ရေးပေးမယ့်နေရာ။ မလိုရင် `NULL` ပေးလို့ရတယ် |

## Values

**[nIndex (UOI_*), USEROBJECTFLAGS.dwFlags Values →](/gwapi/api/getuserobjectinformationw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hObj`** — desktop ဒါမှမဟုတ် window station handle။ အမျိုးအစား: `HDESK` ဒါမှမဟုတ် `HWINSTA` တစ်ခုခုပဲ ရတယ်။ ရတဲ့နေရာ: GetThreadDesktop / GetProcessWindowStation / OpenDesktopW / OpenWindowStationW / CreateDesktopW / CreateWindowStationW။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်/process/token လက်မှတ်ကို ဒီနေရာမှာ ပေးရင် error ကျတယ်။
- **ပိတ်တဲ့နည်း ရတဲ့နေရာပေါ် မူတည်တယ်** — Get* က ရတာကို မပိတ်ရဘူး, Open/Create က ရတာကို CloseDesktop/CloseWindowStation နဲ့ ပိတ်ရတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **SID** | User/group တစ်ခုချင်းစီရဲ့ အမြဲတမ်း နံပါတ် အထောက်အထား (ဥပမာ S-1-5-21-...) |
| **Desktop** | Window တွေ ထားတဲ့ စားပွဲခုံ |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း |
| **Buffer** | Data ခဏထည့်ထားတဲ့ memory နေရာ။ မလောက်ရင် API က လိုတဲ့ အရွယ် ပြန်ပြောတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`, အဖြေက `pvInfo` buffer ထဲမှာ ရတယ်။ ကျရင် `FALSE` — buffer မလောက်ရင် `ERROR_INSUFFICIENT_BUFFER` (122) နဲ့ `lpnLengthNeeded` ထဲမှာ လိုတဲ့ အရွယ် ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = GetThreadDesktop(GetCurrentThreadId());  /* မပိတ်ရ */
WCHAR name[256], type[256];
DWORD needed = 0;
GetUserObjectInformationW(hDesk, UOI_NAME, name, sizeof(name), &needed);
GetUserObjectInformationW(hDesk, UOI_TYPE, type, sizeof(type), &needed);
wprintf(L"%s (%s)\n", name, type);   /* ဥပမာ Default (Desktop) */

BOOL hasInput = FALSE;
if (GetUserObjectInformationW(hDesk, UOI_IO, &hasInput,
                              sizeof(hasInput), &needed))
    printf("receiving input: %s\n", hasInput ? "yes" : "no");
```
