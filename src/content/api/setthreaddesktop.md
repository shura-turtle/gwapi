---
name: SetThreadDesktop
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ခေါ်တဲ့ thread ကို desktop တစ်ခု သတ်မှတ်ပေးတာ။ အဲဒီနောက် thread က
  ဆောက်တဲ့ window တွေက အဲဒီ desktop ပေါ်မှာ ပေါ်မယ်။ Desktop က
  process ရဲ့ လက်ရှိ window station ထဲကဟာ ဖြစ်ရမယ်။
why_use: >-
  သီးခြား desktop (CreateDesktopW နဲ့ ဆောက်ထားတာ) ပေါ်မှာ window
  ဆောက်ချင်ရင် အရင် thread ကို အဲဒီ desktop ဆီ ပြောင်းရတယ်။
  Service တွေက user desktop ပေါ် window ပြချင်တဲ့အခါလည်း သုံးတယ်။
related: [GetThreadDesktop, CreateDesktopW, OpenDesktopW, SetProcessWindowStation]
pitfalls:
  - "အရေးအကြီးဆုံး စည်းကမ်း — ခေါ်တဲ့ thread မှာ window ဒါမှမဟုတ် hook တစ်ခုခု ရှိနေရင် ဒီ API ကျတယ် (လက်ရှိ desktop ကိုပဲ ပြန်သတ်မှတ်တာကလွဲလို့)။ ဒါကြောင့် window မဆောက်ခင်, thread အစမှာပဲ ပြောင်းရတယ်။ Window ဆောက်ပြီးသား thread ကို ပြောင်းချင်ရင် thread အသစ် စရတယ်။"
  - "Desktop က process ရဲ့ လက်ရှိ window station ထဲမှာ ရှိရမယ်။ တခြား window station ထဲက desktop ဆိုရင် အရင် SetProcessWindowStation ပြောင်းရတယ်။"
  - "ဒါက thread ကိုပဲ ပြောင်းတာ — မြင်ရတဲ့ desktop က မပြောင်းဘူး။ User ကို မြင်စေချင်ရင် SwitchDesktop သီးခြား ခေါ်ရတယ်။"
  - "မူလ desktop ကို GetThreadDesktop နဲ့ အရင် မှတ်ထားပါ။ မမှတ်ထားရင် ပြန်သွားဖို့ ခက်တယ်။"
keywords: [set thread desktop, thread desktop ပြောင်း, HDESK, desktop assign, window မဆောက်ခင်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadDesktop(
  HDESK hDesktop
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hDesktop | HDESK | Thread ကို သတ်မှတ်ပေးမယ့် desktop ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateDesktopW, OpenDesktopW, OpenInputDesktop, GetThreadDesktop |

## တန်ဖိုးများ

**[hDesktop လက်မှတ်နံပါတ်မှာ ရှိသင့်တဲ့ DESKTOP_* access rights တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/setthreaddesktop/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hDesktop`** — desktop ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: desktop handle။ ရတဲ့နေရာ: CreateDesktopW / OpenDesktopW / GetThreadDesktop။
- **ပိတ်တဲ့နည်း ရတဲ့နေရာပေါ် မူတည်တယ်** — Create/Open က ရတာကို `CloseDesktop` နဲ့ ပိတ်ရတယ်, GetThreadDesktop က ရတာကို မပိတ်ရဘူး။ Thread သုံးနေတဲ့ desktop ကို ပိတ်လို့ မရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — window station လက်မှတ်ကို ဒီနေရာမှာ ပေးရင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDESK` | Desktop လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Thread** | Process ထဲက အလုပ်လုပ်တဲ့ လမ်းကြောင်း တစ်ခု။ Desktop က thread တစ်ခုချင်းစီမှာ သီးခြား ရှိတယ် |
| **Desktop** | Window တွေ ထားတဲ့ သီးခြား စားပွဲခုံ |
| **Window station** | Desktop တွေ စုထားတဲ့ အခန်း။ Process တစ်ခုက window station တစ်ခုနဲ့ပဲ ချိတ်ထားတယ် |
| **Hook** | Window message / input ကို ကြားဖြတ် ကြည့်တဲ့ နည်းလမ်း။ Hook ရှိနေရင် desktop ပြောင်းလို့ မရဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` — နောက်ဆောက်တဲ့ window တွေက desktop အသစ်ပေါ်မှာ ပေါ်မယ်။ ကျရင် `FALSE` — အများဆုံးက thread မှာ window/hook ရှိနေတာ, ဒါမှမဟုတ် desktop က တခြား window station ထဲမှာ ရှိနေတာ။

## Example

```c
#include <windows.h>
#include <stdio.h>

/* ဒီ thread မှာ window/hook ဘာမှ မရှိသေးဘူးလို့ ယူဆတယ် */
HDESK hOld = GetThreadDesktop(GetCurrentThreadId());
HDESK hNew = OpenDesktopW(L"MyDesktop", 0, FALSE,
                          DESKTOP_CREATEWINDOW | DESKTOP_WRITEOBJECTS |
                          DESKTOP_READOBJECTS);
if (!hNew) { printf("open fail: %lu\n", GetLastError()); return 1; }

if (!SetThreadDesktop(hNew)) {
    printf("set fail: %lu\n", GetLastError());  /* window ရှိနေရင် ဒီမှာ ကျမယ် */
    return 1;
}
/* ... ဒီ desktop ပေါ်မှာ window ဆောက် ... */
SetThreadDesktop(hOld);   /* window တွေ ဖျက်ပြီးမှ ပြန်ပြောင်းလို့ရမယ် */
CloseDesktop(hNew);
```
