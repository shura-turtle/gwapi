---
title: "OpenDesktopW တန်ဖိုးများ"
api: "OpenDesktopW"
slug_ref: "opendesktopw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| (flag မပါ) | `0x0000` | ပုံမှန် ဖွင့်တာ |
| `DF_ALLOWOTHERACCOUNTHOOK` | `0x0001` | တခြား account က process တွေရဲ့ hook ကို ဒီ desktop ပေါ်မှာ အလုပ်လုပ်ခွင့်ပေး |

## dwDesiredAccess — DESKTOP_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DESKTOP_READOBJECTS` | `0x0001` | Desktop ပေါ်က object တွေ ဖတ်ခွင့် |
| `DESKTOP_CREATEWINDOW` | `0x0002` | ဒီ desktop ပေါ်မှာ window ဖန်တီးခွင့် |
| `DESKTOP_CREATEMENU` | `0x0004` | Menu ဖန်တီးခွင့် |
| `DESKTOP_HOOKCONTROL` | `0x0008` | Hook (SetWindowsHookEx) တပ်ခွင့် |
| `DESKTOP_JOURNALRECORD` | `0x0010` | Journal record hook — input မှတ်တမ်းတင်ခွင့် |
| `DESKTOP_JOURNALPLAYBACK` | `0x0020` | Journal playback hook — မှတ်တမ်းထားတဲ့ input ပြန်ဖွင့်ခွင့် |
| `DESKTOP_ENUMERATE` | `0x0040` | Desktop ပေါ်က window တွေ စာရင်းကောက်ခွင့် (EnumDesktopWindows) |
| `DESKTOP_WRITEOBJECTS` | `0x0080` | Desktop ပေါ်က object တွေ ရေးခွင့် |
| `DESKTOP_SWITCHDESKTOP` | `0x0100` | SwitchDesktop နဲ့ ဒီ desktop ကို မြင်ရအောင် ပြောင်းခွင့် |

အကုန်ပေါင်းရင် `0x01FF` ဖြစ်တယ်။ Standard rights (`DELETE` `0x00010000`, `READ_CONTROL` `0x00020000`, `WRITE_DAC` `0x00040000`, `WRITE_OWNER` `0x00080000`) နဲ့ တွဲတောင်းလို့လည်း ရတယ်။ Generic rights: `GENERIC_READ` (`0x80000000`) = ENUMERATE+READOBJECTS+READ_CONTROL, `GENERIC_WRITE` (`0x40000000`) = CREATEMENU+CREATEWINDOW+HOOKCONTROL+JOURNALPLAYBACK+JOURNALRECORD+WRITEOBJECTS+READ_CONTROL, `GENERIC_EXECUTE` (`0x20000000`) = SWITCHDESKTOP+READ_CONTROL, `GENERIC_ALL` (`0x10000000`) = အကုန်။
