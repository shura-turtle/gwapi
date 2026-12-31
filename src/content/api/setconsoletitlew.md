---
name: SetConsoleTitleW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console window ရဲ့ title bar စာသားကို ပြောင်းတယ်။
why_use: >-
  Program အခြေအနေ (ဥပမာ progress %) ကို title မှာ ပြဖို့၊ ဒါမှမဟုတ် window အများကြီးထဲက ကိုယ့်ဟာ ခွဲသိဖို့ သုံးတယ်။
related: [GetConsoleTitleW, GetConsoleWindow, AllocConsole]
pitfalls:
  - "Title ပြောင်းတာက window title ပဲ — process နာမည်/command line မပြောင်းဘူး။"
  - "Windows Terminal အောက်မှာ title ကို terminal ကိုယ်တိုင်က ထိန်းထားနိုင်တယ် — ပြောင်းတာ မပေါ်တတ်ဘူး။"
keywords: [console, title, ခေါင်းစဉ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleTitleW(
  LPCWSTR lpConsoleTitle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpConsoleTitle | <span class="sal sal-in">[in]</span> | LPCWSTR | Title အသစ် စာသား။ ဥပမာ `L"My App - 50%"` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
SetConsoleTitleW(L"Backup - 50% done");
```
