---
name: SetConsoleOutputCP
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console output ရဲ့ code page ကို ပြောင်းတယ်။ 65001 (UTF-8) ထားရင်
  printf နဲ့ UTF-8 စာသား (မြန်မာအပါအဝင်) မှန်မှန် ထွက်တယ်။
why_use: >-
  chcp 65001 လုပ်သလိုပဲ program ထဲကနေ တိုက်ရိုက် UTF-8 ပြောင်းချင်ရင် သုံးတယ်။
related: [GetConsoleCP, WriteConsoleW, ReadConsoleW, SetConsoleMode]
pitfalls:
  - "Output ပဲ ပြောင်းတာ — input အတွက် SetConsoleCP သီးသန့် ခေါ်ရတယ်။"
  - "Code page ပြောင်းရုံနဲ့ font မှာ မြန်မာစာလုံး မရှိရင် လေးထောင့်ကွက်ပဲ ပေါ်မယ် — font လည်း လိုတယ်။"
  - "Program ပြီးရင် အဟောင်း ပြန်ထားခဲ့၊ မဟုတ်ရင် shell ရဲ့ စာတွေ ပျက်ကျန်နိုင်တယ်။"
  - "WriteConsoleW (Unicode) သုံးရင် ဒါမလိုဘူး — code page က ANSI output အတွက်ပဲ။"
keywords: [console, code page, utf-8, "65001", chcp, မြန်မာစာ]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleOutputCP(
  UINT wCodePageID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wCodePageID | <span class="sal sal-in">[in]</span> | UINT | Code page နံပါတ်။ UTF-8 ဆို `65001` |

## Values

**[wCodePageID Values →](/gwapi/api/setconsoleoutputcp/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | unsigned int — အပေါင်းကိန်း။ Code page နံပါတ်လို နေရာမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
UINT old = GetConsoleOutputCP();
SetConsoleOutputCP(65001);   /* UTF-8 output */
printf("\xe1\x80\x99\xe1\x80\x84\xe1\x80\xba\xe1\x80\x82\xe1\x80\xac\n"); /* UTF-8 bytes */
SetConsoleOutputCP(old);
```
