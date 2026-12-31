---
name: GetConsoleScreenBufferInfo
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console screen buffer ရဲ့ အချက်အလက် — အရွယ်၊ cursor နေရာ၊
  လက်ရှိအရောင်၊ မြင်ရတဲ့ window နေရာ — ကို struct ထဲ ထည့်ပေးတယ်။
why_use: >-
  Terminal အကျယ် သိပြီး စာကို အလယ်ချတာ၊ အရောင်အဟောင်း သိမ်းတာ၊ cursor နေရာ မှတ်ထားတာမျိုးမှာ သုံးတယ်။
related: [SetConsoleTextAttribute, SetConsoleCursorPosition, FillConsoleOutputCharacterW]
pitfalls:
  - "dwSize က buffer တစ်ခုလုံး အရွယ် (scrollback ပါ)၊ srWindow က မြင်ရတဲ့ အပိုင်း — အကျယ်လိုရင် srWindow.Right-Left+1 ကို သုံး။"
  - "Handle က console မဟုတ်ရင် ကျတယ် (redirect လုပ်ထားရင်)။"
keywords: [console, screen buffer, cursor, အရွယ်, အကျယ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetConsoleScreenBufferInfo(
  HANDLE                        hConsoleOutput,
  PCONSOLE_SCREEN_BUFFER_INFO    lpConsoleScreenBufferInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| lpConsoleScreenBufferInfo | <span class="sal sal-out">[out]</span> | PCONSOLE_SCREEN_BUFFER_INFO | အချက်အလက် ထည့်ပေးမယ့် struct လိပ်စာ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### CONSOLE_SCREEN_BUFFER_INFO field များ / fields

| Name | Hex | Meaning |
|---|---|---|
| `dwSize` | `COORD` | Buffer တစ်ခုလုံး အရွယ် (ကော်လံ × အတန်း) |
| `dwCursorPosition` | `COORD` | Cursor လက်ရှိနေရာ (0 က စရေ) |
| `wAttributes` | `WORD` | လက်ရှိ စာလုံး/နောက်ခံ အရောင် |
| `srWindow` | `SMALL_RECT` | မြင်ရတဲ့ window အပိုင်း (Left/Top/Right/Bottom) |
| `dwMaximumWindowSize` | `COORD` | Window အကြီးဆုံး ဖြစ်နိုင်တဲ့ အရွယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PCONSOLE_SCREEN_BUFFER_INFO` | Console screen buffer အချက်အလက် (အရွယ်၊ cursor နေရာ၊ အရောင်) စုထားတဲ့ struct ရဲ့ လိပ်စာ |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
CONSOLE_SCREEN_BUFFER_INFO info;
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
if (GetConsoleScreenBufferInfo(hOut, &info)) {
    int width = info.srWindow.Right - info.srWindow.Left + 1;
    printf("width=%d cursor=(%d,%d)\n", width,
           info.dwCursorPosition.X, info.dwCursorPosition.Y);
}
```
