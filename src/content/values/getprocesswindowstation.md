---
title: "GetProcessWindowStation တန်ဖိုးများ"
api: "GetProcessWindowStation"
slug_ref: "getprocesswindowstation"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## ဆက်စပ် WINSTA_* access rights (ပြန်ရတဲ့ လက်မှတ်နံပါတ် အကြောင်း နားလည်ဖို့)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WINSTA_ENUMDESKTOPS` | `0x0001` | Desktop တွေ စာရင်းကောက်ခွင့် |
| `WINSTA_READATTRIBUTES` | `0x0002` | Window station အချက်အလက် ဖတ်ခွင့် |
| `WINSTA_ACCESSCLIPBOARD` | `0x0004` | Clipboard သုံးခွင့် |
| `WINSTA_CREATEDESKTOP` | `0x0008` | Desktop အသစ် ဆောက်ခွင့် |
| `WINSTA_WRITEATTRIBUTES` | `0x0010` | Window station အချက်အလက် ရေးခွင့် |
| `WINSTA_ACCESSGLOBALATOMS` | `0x0020` | Global atom table သုံးခွင့် |
| `WINSTA_EXITWINDOWS` | `0x0040` | Logoff/shutdown လုပ်ခွင့် |
| `WINSTA_ENUMERATE` | `0x0100` | Window station တွေ စာရင်းကောက်ခွင့် |
| `WINSTA_READSCREEN` | `0x0200` | Screen အချက်အလက် ဖတ်ခွင့် |
| `WINSTA_ALL_ACCESS` | `0x037F` | WINSTA_* အကုန် ပေါင်းထားတာ |
