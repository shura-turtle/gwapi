---
title: "SetThreadDesktop တန်ဖိုးများ"
api: "SetThreadDesktop"
slug_ref: "setthreaddesktop"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## hDesktop လက်မှတ်နံပါတ်မှာ ရှိသင့်တဲ့ DESKTOP_* access rights

ဒီ API ကိုယ်တိုင်က access အထူး မတောင်းဘူး, ဒါပေမယ့် ပြောင်းပြီးနောက် လုပ်မယ့် အလုပ်တွေက လက်မှတ်နံပါတ်မှာ ပါတဲ့ rights ပေါ် မူတည်တယ်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DESKTOP_READOBJECTS` | `0x0001` | Desktop ပေါ်က object တွေ ဖတ်ခွင့် |
| `DESKTOP_CREATEWINDOW` | `0x0002` | Window ဖန်တီးခွင့် — window ဆောက်မယ်ဆိုရင် ဒါ မဖြစ်မနေ လိုတယ် |
| `DESKTOP_CREATEMENU` | `0x0004` | Menu ဖန်တီးခွင့် |
| `DESKTOP_HOOKCONTROL` | `0x0008` | Hook တပ်ခွင့် |
| `DESKTOP_JOURNALRECORD` | `0x0010` | Journal record hook ခွင့် |
| `DESKTOP_JOURNALPLAYBACK` | `0x0020` | Journal playback hook ခွင့် |
| `DESKTOP_ENUMERATE` | `0x0040` | Window တွေ စာရင်းကောက်ခွင့် |
| `DESKTOP_WRITEOBJECTS` | `0x0080` | Object တွေ ရေးခွင့် |
| `DESKTOP_SWITCHDESKTOP` | `0x0100` | SwitchDesktop နဲ့ မြင်ရအောင် ပြောင်းခွင့် |
