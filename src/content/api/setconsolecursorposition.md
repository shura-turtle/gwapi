---
name: SetConsoleCursorPosition
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Cursor ကို console ထဲက သတ်မှတ်နေရာ (ကော်လံ၊ အတန်း) ကို ရွှေ့တယ်။
  နောက်ရေးမယ့် စာသား အဲဒီနေရာက စထွက်တယ်။
why_use: >-
  Progress bar ကို တစ်နေရာတည်းမှာ ပြန်ပြန်ရေးတာ၊ menu/TUI ဆွဲတာမျိုးမှာ သုံးတယ်။
related: [GetConsoleScreenBufferInfo, FillConsoleOutputCharacterW, WriteConsoleW]
pitfalls:
  - "နေရာက 0 က စရေတယ် — (0,0) က ဘယ်အပေါ်ထောင့်။ Buffer အပြင်ဘက် ပေးရင် ကျတယ်။"
  - "Y က buffer အတန်း (scrollback ပါ) — မြင်ရတဲ့ window အတန်းနဲ့ မတူနိုင်ဘူး။ srWindow.Top နဲ့ ပေါင်းစဉ်းစား။"
keywords: [console, cursor, နေရာ, cursor ရွှေ့]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleCursorPosition(
  HANDLE hConsoleOutput,
  COORD  dwCursorPosition
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| dwCursorPosition | <span class="sal sal-in">[in]</span> | COORD | Cursor ထားမယ့် နေရာ (X ကော်လံ၊ Y အတန်း၊ 0 က စရေ) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `COORD` | Console ထဲက နေရာ (X = ကော်လံ၊ Y = အတန်း) ပြတဲ့ struct။ SHORT နှစ်ခု ပါတယ်။ 0 ကနေ စရေတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။ Buffer အပြင်ဆို `ERROR_INVALID_PARAMETER` (87)။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
COORD pos = {0, 0};
SetConsoleCursorPosition(hOut, pos);  /* back to top-left */
```
