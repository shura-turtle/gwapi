---
title: "OpenWindowStationW တန်ဖိုးများ"
api: "OpenWindowStationW"
slug_ref: "openwindowstationw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — WINSTA_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Desktop တွေ စာရင်းကောက်ခွင့် (EnumDesktops) |
| `WINSTA_READATTRIBUTES` | `0x0002` | Window station အချက်အလက် ဖတ်ခွင့် |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Clipboard သုံးခွင့် |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Desktop အသစ် ဆောက်ခွင့် |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Window station အချက်အလက် ရေးခွင့် |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Global atom table သုံးခွင့် |
| `WINSTA_EXITWINDOWS` | `0x0040` | ExitWindowsEx နဲ့ logoff/shutdown လုပ်ခွင့် |
| `WINSTA_ENUMERATE` | `0x0100` | Window station တွေ စာရင်းကောက်ခွင့် (EnumWindowStations) |
| `WINSTA_READSCREEN` | `0x0200` | Screen အချက်အလက် ဖတ်ခွင့် |
| `WINSTA_ALL_ACCESS` | `0x037F` | အပေါ်က WINSTA_* အကုန် ပေါင်းထားတာ (standard rights မပါဘူး) |

Standard rights: `DELETE` `0x00010000`, `READ_CONTROL` `0x00020000`, `WRITE_DAC` `0x00040000`, `WRITE_OWNER` `0x00080000`။ Generic rights: `GENERIC_READ` (`0x80000000`) = ENUMDESKTOPS+ENUMERATE+READATTRIBUTES+READSCREEN+READ_CONTROL, `GENERIC_WRITE` (`0x40000000`) = ACCESSCLIPBOARD+CREATEDESKTOP+WRITEATTRIBUTES+READ_CONTROL, `GENERIC_EXECUTE` (`0x20000000`) = ACCESSGLOBALATOMS+EXITWINDOWS+READ_CONTROL, `GENERIC_ALL` (`0x10000000`) = အကုန်။
