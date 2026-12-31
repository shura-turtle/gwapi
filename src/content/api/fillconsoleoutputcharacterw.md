---
name: FillConsoleOutputCharacterW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console ထဲက သတ်မှတ်နေရာက စပြီး စာလုံးတစ်လုံးတည်းနဲ့
  အရေအတွက်အတိုင်း ဆက်တိုက် ဖြည့်ရေးတယ်။ Screen ရှင်းဖို့ အသုံးများတယ်။
why_use: >-
  Screen တစ်ခုလုံးကို space နဲ့ ဖြည့်ပြီး ရှင်းတာ (cls လိုမျိုး)၊ ဒါမှမဟုတ် မျဉ်းဆွဲတာမျိုးမှာ သုံးတယ်။
related: [GetConsoleScreenBufferInfo, SetConsoleCursorPosition, WriteConsoleW]
pitfalls:
  - "အရောင် (attribute) မပြောင်းဘူး — အရောင်ပါ ရှင်းချင်ရင် FillConsoleOutputAttribute ပါ တွဲခေါ်ရတယ်။"
  - "Cursor နေရာ မရွှေ့ဘူး — ရှင်းပြီးရင် SetConsoleCursorPosition နဲ့ (0,0) ပြန်ထား။"
keywords: [console, screen ရှင်း, fill, cls]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL FillConsoleOutputCharacterW(
  HANDLE  hConsoleOutput,
  WCHAR   cCharacter,
  DWORD   nLength,
  COORD   dwWriteCoord,
  LPDWORD lpNumberOfCharsWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| cCharacter | <span class="sal sal-in">[in]</span> | WCHAR | ဖြည့်မယ့် စာလုံး။ ရှင်းဖို့ဆို `L' '` (space) |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | ဖြည့်မယ့် cell အရေအတွက် |
| dwWriteCoord | <span class="sal sal-in">[in]</span> | COORD | စဖြည့်မယ့် နေရာ (X ကော်လံ၊ Y အတန်း) |
| lpNumberOfCharsWritten | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ဖြည့်လိုက်တဲ့ အရေအတွက် ပြန်ထည့်ပေးတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `WCHAR` | Unicode စာလုံးတစ်လုံး (2 byte)။ ဥပမာ `L' '` |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `COORD` | Console ထဲက နေရာ (X = ကော်လံ၊ Y = အတန်း) ပြတဲ့ struct။ SHORT နှစ်ခု ပါတယ်။ 0 ကနေ စရေတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
CONSOLE_SCREEN_BUFFER_INFO info;
GetConsoleScreenBufferInfo(hOut, &info);
DWORD cells = info.dwSize.X * info.dwSize.Y;
COORD home = {0, 0};
DWORD done;
FillConsoleOutputCharacterW(hOut, L' ', cells, home, &done);
SetConsoleCursorPosition(hOut, home);
```
