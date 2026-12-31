---
name: GetStdHandle
dll: kernel32.dll
header: processenv.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Process ရဲ့ standard input/output/error handle ကို ယူတယ်။
  Console API အများစုက ဒီ handle နဲ့ စရတယ်။
why_use: >-
  WriteConsoleW/ReadConsoleW/SetConsoleMode တို့အတွက် console handle လိုတိုင်း ဒါနဲ့ ယူရတယ်။
related: [SetStdHandle, WriteConsoleW, ReadConsoleW, GetFileType]
pitfalls:
  - "ရတဲ့ handle ကို CloseHandle မလုပ်ရဘူး — ကိုယ်ပိုင်တာ မဟုတ်ဘူး၊ process တစ်ခုလုံး မျှသုံးတာ။"
  - "Redirect လုပ်ထားရင် handle က console မဟုတ်ဘဲ ဖိုင်/pipe ဖြစ်နေတယ် — console API တွေ ကျမယ်။ GetFileType နဲ့ စစ်။"
  - "ကျရင် INVALID_HANDLE_VALUE၊ std device မရှိရင် NULL ပြန်နိုင်တယ် — နှစ်ခုလုံး စစ်။"
keywords: [console, stdin, stdout, stderr, standard handle]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE GetStdHandle(
  DWORD nStdHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nStdHandle | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် standard handle လဲ — အောက်က တန်ဖိုးတွေထဲက တစ်ခု |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nStdHandle တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `STD_INPUT_HANDLE` | `-10 (0xFFFFFFF6)` | Keyboard input (stdin) |
| `STD_OUTPUT_HANDLE` | `-11 (0xFFFFFFF5)` | Screen output (stdout) |
| `STD_ERROR_HANDLE` | `-12 (0xFFFFFFF4)` | Error output (stderr) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

Handle ပြန်တယ်။ ကျရင် `INVALID_HANDLE_VALUE`၊ std device မရှိရင် `NULL` ဖြစ်နိုင်တယ်။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
HANDLE hIn  = GetStdHandle(STD_INPUT_HANDLE);
HANDLE hErr = GetStdHandle(STD_ERROR_HANDLE);
```
