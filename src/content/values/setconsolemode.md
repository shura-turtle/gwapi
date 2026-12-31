---
title: "SetConsoleMode တန်ဖိုးများ"
api: "SetConsoleMode"
slug_ref: "setconsolemode"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Input handle mode flag များ

| Name | Hex | Meaning |
|---|---|---|
| `ENABLE_PROCESSED_INPUT` | `0x0001` | Ctrl+C ကို system က ကိုင်တွယ်တယ် (signal ဖြစ်တယ်) |
| `ENABLE_LINE_INPUT` | `0x0002` | Enter နှိပ်မှ ReadConsole ပြန်လာ (line mode) |
| `ENABLE_ECHO_INPUT` | `0x0004` | ရိုက်တဲ့ စာလုံး screen ပေါ် ပြတယ် (LINE_INPUT နဲ့ တွဲမှ) |
| `ENABLE_WINDOW_INPUT` | `0x0008` | Window အရွယ်ပြောင်းတဲ့ event တွေ ရတယ် |
| `ENABLE_MOUSE_INPUT` | `0x0010` | Mouse event တွေ ရတယ် |
| `ENABLE_INSERT_MODE` | `0x0020` | Insert mode (EXTENDED_FLAGS နဲ့ တွဲမှ အကျိုးသက်) |
| `ENABLE_QUICK_EDIT_MODE` | `0x0040` | Mouse နဲ့ စာရွေး/copy လုပ်လို့ရ (EXTENDED_FLAGS နဲ့ တွဲ) |
| `ENABLE_EXTENDED_FLAGS` | `0x0080` | INSERT/QUICK_EDIT flag တွေ အကျိုးသက်ဖို့ လိုတယ် |
| `ENABLE_AUTO_POSITION` | `0x0100` | Window ကို အလိုအလျောက် နေရာချ (EXTENDED_FLAGS နဲ့ တွဲ) |
| `ENABLE_VIRTUAL_TERMINAL_INPUT` | `0x0200` | Key တွေကို VT escape sequence အဖြစ် ရတယ် |

## Output handle mode flag များ

| Name | Hex | Meaning |
|---|---|---|
| `ENABLE_PROCESSED_OUTPUT` | `0x0001` | \b, \t, \n လို control စာလုံးတွေကို အဓိပ္ပာယ်ဖော်တယ် |
| `ENABLE_WRAP_AT_EOL_OUTPUT` | `0x0002` | အတန်းအဆုံး ရောက်ရင် နောက်အတန်း အလိုအလျောက် ဆင်း |
| `ENABLE_VIRTUAL_TERMINAL_PROCESSING` | `0x0004` | ANSI/VT escape sequence (အရောင်၊ cursor) အလုပ်လုပ်တယ် |
| `DISABLE_NEWLINE_AUTO_RETURN` | `0x0008` | အတန်းဆင်းရင် cursor ကို အစသို့ အလိုအလျောက် မပြန်ဘူး (VT_PROCESSING နဲ့ တွဲ) |
| `ENABLE_LVB_GRID_WORLDWIDE` | `0x0010` | LVB grid attribute တွေ အလုပ်လုပ် (VT_PROCESSING နဲ့ တွဲ) |

ဥပမာ ANSI အရောင် — output mode အဟောင်းကို ဖတ်ပြီး `mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING` ပြန်ရေး။ Password — input mode ကနေ `ENABLE_ECHO_INPUT` ကို `mode & ~ENABLE_ECHO_INPUT` နဲ့ ဖြုတ်။
