---
name: GetConsoleWindow
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် console window ရဲ့ HWND ကို ပြန်ပေးတယ်။
  Console မရှိရင် NULL ပြန်တယ်။
why_use: >-
  Console window ကို ဖျောက်ဖို့/ပြဖို့ (ShowWindow)၊ နေရာရွှေ့ဖို့၊ ဒါမှမဟုတ် console ရှိမရှိ စစ်ဖို့ သုံးတယ်။
related: [AllocConsole, AttachConsole, FreeConsole]
pitfalls:
  - "Windows Terminal / ConPTY အောက်မှာဆို ပြန်ရတဲ့ HWND က မြင်ရတဲ့ window အစစ် မဟုတ်ဘဲ pseudoconsole ရဲ့ handle ဖြစ်နိုင်တယ် — ShowWindow လို window အလုပ်တွေ မထူးခြားဘူး။"
  - "NULL ပြန်တာက error မဟုတ်ဘူး — console မရှိတာကို ပြောတာ။"
keywords: [console, HWND, console window, console ဖျောက်]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetConsoleWindow(void);
```

## Parameters

Parameter မရှိဘူး။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window ရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — window ကို ညွှန်တဲ့ နံပါတ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Console window ရဲ့ `HWND`၊ console မရှိရင် `NULL`။

## Example

```c
HWND hwnd = GetConsoleWindow();
if (hwnd) ShowWindow(hwnd, SW_HIDE);  /* hide console */
```

## Malicious usage

**Attacker view** — Malware က AllocConsole နဲ့ console ဖွင့်ပြီး GetConsoleWindow + ShowWindow(SW_HIDE) နဲ့ window ကို ဖျောက်ထားတတ်တယ် — shell က နောက်ကွယ်မှာ run နေပေမယ့် user မမြင်ရဘူး။

**Defender view** — မြင်ရတဲ့ window မရှိဘဲ console process (cmd/powershell) run နေတာမျိုးပါ။

Defense — process tree နဲ့ parent-child ဆက်နွယ်မှုကို စောင့်ကြည့်ပြီး window မရှိတဲ့ shell ကို alert တင်ပါ။
