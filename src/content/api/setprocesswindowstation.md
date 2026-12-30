---
name: SetProcessWindowStation
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ခေါ်တဲ့ process ကို window station တစ်ခုနဲ့ ချိတ်ပေးတာ။ အဲဒီနောက်
  process က အဲဒီ window station ထဲက desktop, clipboard, global atom
  တွေကို သုံးလို့ရတယ်။ Window station က လက်ရှိ session ထဲကဟာ
  ဖြစ်ရမယ်။
why_use: >-
  Service က WinSta0 ကို ဖွင့်ပြီး ချိတ်လိုက်မှ user desktop ပေါ်မှာ
  window ဆောက်လို့ရတယ်။ ဒါမှမဟုတ် သီးခြား window station ဆောက်ပြီး
  program ကို အဲဒီထဲ ခွဲထားချင်တဲ့အခါ သုံးတယ်။
related: [GetProcessWindowStation, OpenWindowStationW, CreateWindowStationW, SetThreadDesktop]
pitfalls:
  - "Window station က လက်ရှိ session ထဲမှာ ရှိရမယ်။ တခြား session ရဲ့ WinSta0 နဲ့ ချိတ်လို့ မရဘူး။"
  - "မူလ window station ကို GetProcessWindowStation နဲ့ အရင် မှတ်ထားပါ။ အလုပ်ပြီးရင် အဲဒါနဲ့ ပြန်ချိတ်ရတယ် — မဟုတ်ရင် process က မှားတဲ့ အခန်းထဲ ကျန်ခဲ့မယ်။"
  - "ချိတ်ပြီးတာနဲ့ thread ရဲ့ desktop က အလိုအလျောက် မပြောင်းသေးဘူး။ Desktop ပါ ပြောင်းချင်ရင် OpenDesktopW + SetThreadDesktop ထပ် လုပ်ရတယ် (thread မှာ window/hook မရှိသေးခင်)။"
  - "Service က interactive desktop (WinSta0\\Default) ပေါ်မှာ window ဖွင့်တာက လုံခြုံရေး အန္တရာယ် ရှိတယ် — user program က အဲဒီ window ကို message ပို့ပြီး service ကို တိုက်ခိုက်နိုင်တယ်။ တတ်နိုင်ရင် user session ထဲမှာ သီးခြား process စတဲ့နည်းကို သုံးပါ။"
keywords: [set process window station, window station ချိတ်, HWINSTA, WinSta0 ချိတ်, service desktop]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetProcessWindowStation(
  HWINSTA hWinSta
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWinSta | HWINSTA | Process ကို ချိတ်ပေးမယ့် window station ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowStationW, OpenWindowStationW, GetProcessWindowStation |

## တန်ဖိုးများ

**[hWinSta လက်မှတ်နံပါတ်မှာ ရှိသင့်တဲ့ WINSTA_* access rights တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/setprocesswindowstation/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWinSta`** — window station ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: window station handle။ ရတဲ့နေရာ: CreateWindowStationW / OpenWindowStationW / GetProcessWindowStation။
- **ပိတ်တဲ့နည်း ရတဲ့နေရာပေါ် မူတည်တယ်** — Create/Open က ရတာကို `CloseWindowStation` နဲ့ ပိတ်ရတယ်, GetProcessWindowStation က ရတာကို မပိတ်ရဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — desktop လက်မှတ်ကို ဒီနေရာမှာ ပေးရင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWINSTA` | Window station လက်မှတ်နံပါတ် (handle) ရဲ့ type နာမည် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Window station** | Desktop တွေ + clipboard + global atom တွေ စုထားတဲ့ အခန်း။ Process တစ်ခုက တစ်ခုနဲ့ပဲ ချိတ်ထားတယ် |
| **Desktop** | Window တွေ ထားတဲ့ စားပွဲခုံ။ Window station ထဲမှာ ရှိတယ် |
| **Session** | Logon တစ်ခုစာ သီးခြား အခန်း။ Window station က session တစ်ခုထဲမှာပဲ ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` — process က window station အသစ်နဲ့ ချိတ်သွားတယ်။ ကျရင် `FALSE` — အများဆုံးက window station က တခြား session ထဲမှာ ရှိနေတာ, ဒါမှမဟုတ် လက်မှတ်နံပါတ် မှားတာ။

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hOld = GetProcessWindowStation();  /* မူလ မှတ်ထား (မပိတ်ရ) */
HWINSTA hWinSta = OpenWindowStationW(L"WinSta0", FALSE, WINSTA_ALL_ACCESS);
if (!hWinSta) { printf("open fail: %lu\n", GetLastError()); return 1; }

if (!SetProcessWindowStation(hWinSta)) {
    printf("set fail: %lu\n", GetLastError());
    return 1;
}
/* ... အခု WinSta0 ထဲက desktop ဖွင့်လို့ရပြီ ... */
SetProcessWindowStation(hOld);   /* မူလ ပြန်ချိတ် */
CloseWindowStation(hWinSta);
```
