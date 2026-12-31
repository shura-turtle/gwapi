---
name: SetUserObjectInformationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Desktop ဒါမှမဟုတ် window station ရဲ့ အချက်အလက် သတ်မှတ်တာ။
  GetUserObjectInformationW က မေးတာ, ဒါက ရေးတာ — ဒါပေမယ့် ရေးလို့
  ရတာက အကန့်အသတ် ရှိတယ်, အဓိကက UOI_FLAGS (inherit ဖြစ်မလား ဆိုတာ) ပဲ။
why_use: >-
  Desktop/window station handleကို child process ကို ဆက်ပေးမလား
  (inherit) ဆိုတာ ပြောင်းချင်တဲ့အခါ သုံးတယ်။ ဥပမာ သီးခြား desktop
  ဆောက်ပြီး child process ကို အဲဒီ desktop ပေါ်မှာ စချင်ရင် handleကို
  inheritable လုပ်ပေးရတယ်။
related: [GetUserObjectInformationW, CreateDesktopW, CreateWindowStationW, GetThreadDesktop]
pitfalls:
  - "ရေးလို့ရတဲ့ nIndex က UOI_FLAGS (1) နဲ့ UOI_TIMERPROC_EXCEPTION_SUPPRESSION (7) ပဲ ရှိတယ်။ UOI_NAME / UOI_TYPE / UOI_USER_SID စတာတွေ ရေးလို့ မရဘူး — အဲဒါတွေက Get ဘက်မှာပဲ ရတယ်။"
  - "UOI_TIMERPROC_EXCEPTION_SUPPRESSION က desktop/window station အတွက် မဟုတ်ဘူး — hObj မှာ GetCurrentProcess() pseudo handle ပေးရတယ်, pvInfo က BOOL ကို ညွှန်ရတယ်။"
  - "USEROBJECTFLAGS.fReserved ကို မထိနဲ့ — 0 ထားပါ။ dwFlags မှာ WSF_VISIBLE က window station အတွက်ပဲ အဓိပ္ပာယ် ရှိတယ်။"
  - "လက်ရှိ flag တွေကို GetUserObjectInformationW (UOI_FLAGS) နဲ့ အရင် ဖတ်ပြီး လိုတာပဲ ပြင်ပါ — အကုန် 0 နဲ့ အစားထိုးရင် မလိုတဲ့ အပြောင်းအလဲတွေ ဖြစ်နိုင်တယ်။"
keywords: [set user object information, UOI_FLAGS, inherit handle, USEROBJECTFLAGS, WSF_VISIBLE, desktop inherit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetUserObjectInformationW(
  HANDLE hObj,
  int    nIndex,
  PVOID  pvInfo,
  DWORD  nLength
);

typedef struct _USEROBJECTFLAGS {
  BOOL  fInherit;   /* handleကို child process ဆက်ပေးမလား */
  BOOL  fReserved;  /* သိမ်းထားတာ — 0 ထားပါ */
  DWORD dwFlags;    /* WSF_VISIBLE စသည် */
} USEROBJECTFLAGS;
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObj | <span class="sal sal-in">[in]</span> | HANDLE | Desktop (`HDESK`) / window station (`HWINSTA`) handle။ `UOI_TIMERPROC_EXCEPTION_SUPPRESSION` ဆိုရင် `GetCurrentProcess()` pseudo handle |
| nIndex | <span class="sal sal-in">[in]</span> | int | ဘာသတ်မှတ်မလဲ — `UOI_FLAGS` (1) ဒါမှမဟုတ် `UOI_TIMERPROC_EXCEPTION_SUPPRESSION` (7) ပဲ ရတယ် |
| pvInfo | <span class="sal sal-in">[in]</span> | PVOID | သတ်မှတ်မယ့် တန်ဖိုး ထားတဲ့ buffer။ UOI_FLAGS ဆိုရင် `USEROBJECTFLAGS` struct, TIMERPROC ဆိုရင် `BOOL` |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte) — ဥပမာ `sizeof(USEROBJECTFLAGS)` |

## Values

**[nIndex (UOI_*), USEROBJECTFLAGS.dwFlags, USEROBJECTFLAGS field များ Values →](/gwapi/api/setuserobjectinformationw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hObj`** — desktop ဒါမှမဟုတ် window station handle။ အမျိုးအစား: `HDESK` / `HWINSTA` (TIMERPROC flag ဆိုရင် process pseudo handle)။ ရတဲ့နေရာ: CreateDesktopW / OpenDesktopW / CreateWindowStationW / OpenWindowStationW။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်/token လက်မှတ်ကို ဒီနေရာမှာ ပေးရင် error ကျတယ်။
- **ပိတ်တဲ့နည်း ရတဲ့နေရာပေါ် မူတည်တယ်** — Create/Open က ရတာကို CloseDesktop/CloseWindowStation နဲ့ ပိတ်ရတယ်, Get* က ရတာကို မပိတ်ရဘူး။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်/မှန်၊ `FALSE` = ကျရှုံး/မှား |
| **Inherit** | Child process စတဲ့အခါ handleကို ဆက်ပေးတာ။ ဆက်ပေးမှ child က အဲဒီ desktop/window station ကို သုံးလို့ရတယ် |
| **Desktop** | Window တွေ ထားတဲ့ စားပွဲခုံ |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` — nIndex မှားရင် (ရေးလို့မရတဲ့ UOI_* ပေးရင်) ဒါမှမဟုတ် handle အမျိုးအစား မှားရင် ကျတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = CreateDesktopW(L"ChildDesktop", NULL, NULL, 0,
                             GENERIC_ALL, NULL);
if (!hDesk) { printf("create fail: %lu\n", GetLastError()); return 1; }

/* child process ကို ဒီ desktop handle ဆက်ပေးလို့ရအောင် လုပ် */
USEROBJECTFLAGS flags = {0};
DWORD needed = 0;
GetUserObjectInformationW(hDesk, UOI_FLAGS, &flags, sizeof(flags), &needed);
flags.fInherit = TRUE;
if (!SetUserObjectInformationW(hDesk, UOI_FLAGS, &flags, sizeof(flags)))
    printf("set fail: %lu\n", GetLastError());

/* ... CreateProcessW(..., bInheritHandles=TRUE, ...) ... */
CloseDesktop(hDesk);
```
