---
name: GetDesktopWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Desktop တစ်ခုလုံးကို ကိုယ်စားပြုတဲ့ window handle ကို ယူတာ။ Window အားလုံးရဲ့ အမြစ်ပဲ။
why_use: >-
  Screen အရွယ်အစား တိုင်းချင်ရင်၊ ဒါမှမဟုတ် <b>desktop ပေါ်မှာ ဆွဲချင်ရင် (GetDC နဲ့)</b> ဒီ handle လိုတယ်။
related: [GetDC, EnumWindows, FindWindowW]
pitfalls:
  - "ဒီ handle ကို DestroyWindow / CloseHandle လုပ်လို့ မရဘူး — Windows ပိုင်တာ။"
  - "Desktop window ကို ဖျောက်တာ/ရွှေ့တာ မလုပ်နဲ့။"
keywords: [desktop window, screen handle]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetDesktopWindow(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `SM_CXSCREEN` | `0` | Screen အကျယ် (GetSystemMetrics နဲ့ မေး) |
| `SM_CYSCREEN` | `1` | Screen အမြင့် (GetSystemMetrics နဲ့ မေး) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Desktop window ရဲ့ handle။

## Example

```c
HWND desktop = GetDesktopWindow();
RECT rc;
GetWindowRect(desktop, &rc); /* screen အရွယ် */
```


## Malicious usage

**Attacker view** — **Technique — Screen capture / overlay ပြင်ဆင်မှု။** Spyware က desktop handle ကနေ GetDC ယူပြီး screen ကို ဓာတ်ပုံရိုက် (BitBlt) တတ်တယ်။ Overlay malware ကလည်း desktop အရွယ်ကို တိုင်းပြီး အတု window ကို အပြည့်အုပ်တယ်။

**Defender view** — မသိတဲ့ process က desktop DC ကနေ ခဏခဏ BitBlt လုပ်နေရင် screen capture သံသယရှိစရာပါ။

Defense — EDR နဲ့ screen capture အပြုအမူကို စောင့်ကြည့်ပါ၊ မသိတဲ့ program ကို screen recording အခွင့် မပေးပါနဲ့။
