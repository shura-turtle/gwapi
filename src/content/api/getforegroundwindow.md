---
name: GetForegroundWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  အခုလက်ရှိ user ကြည့်နေတဲ့၊ keyboard input ရနေတဲ့ window ကို ယူတာ။ Screen ပေါ်မှာ အရှေ့ဆုံးက window ပေါ့။
why_use: >-
  'User အခု ဘာသုံးနေလဲ' သိချင်ရင် သုံးတယ် — activity tracker၊ screenshot tool၊ game overlay တွေမှာ အသုံးများတယ်။
related: [SetForegroundWindow, FindWindowW, GetWindowThreadProcessId, GetWindowTextW]
pitfalls:
  - "Desktop ကို click လုပ်ထားချိန်၊ window ပြောင်းနေချိန်မှာ `NULL` ပြန်နိုင်တယ်။ စစ်ပြီးမှ သုံး။"
keywords: [foreground window, active window, အရှေ့ဆုံး window, လက်ရှိ window]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND GetForegroundWindow(void);
```

## Parameter များ

Parameter မရှိဘူး။






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အရှေ့ဆုံး window ရဲ့ HWND။ တစ်ခုမှ မရှိရင် `NULL`။

## Example

```c
HWND h = GetForegroundWindow();
WCHAR title[256];
if (h) GetWindowTextW(h, title, 256);
```
