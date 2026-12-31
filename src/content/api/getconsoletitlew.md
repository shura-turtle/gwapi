---
name: GetConsoleTitleW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console window ရဲ့ လက်ရှိ title စာသားကို buffer ထဲ ကူးထည့်ပေးတယ်။
why_use: >-
  Title အဟောင်းကို သိမ်းထားပြီး အလုပ်ပြီးရင် ပြန်ထားဖို့ သုံးတယ်။
related: [SetConsoleTitleW, GetConsoleWindow]
pitfalls:
  - "Buffer သေးရင် စာသား ပြတ်သွားနိုင်တယ် — MAX_PATH (260) လောက် ကြီးကြီးပေး။"
  - "ပြန်ရတဲ့ ကိန်းက ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (\0 မပါ)။ 0 ဆိုရင် ကျတာ ဒါမှမဟုတ် title အလွတ်။"
keywords: [console, title, ခေါင်းစဉ် ယူ]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetConsoleTitleW(
  LPWSTR lpConsoleTitle,
  DWORD  nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpConsoleTitle | <span class="sal sal-out">[out]</span> | LPWSTR | Title ကူးထည့်မယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (စာလုံးအရေအတွက်နဲ့၊ byte မဟုတ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | ရေးလို့ရတဲ့ Unicode စာသား buffer ရဲ့ လိပ်စာ။ API က အထဲကို စာရေးထည့်ပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် ပြန်တယ်။ ကျရင် `0` — `GetLastError()` နဲ့ စစ်။

## Example

```c
WCHAR title[MAX_PATH];
DWORD n = GetConsoleTitleW(title, MAX_PATH);
if (n) wprintf(L"title: %s\n", title);
```
