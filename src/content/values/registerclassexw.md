---
title: "RegisterClassExW တန်ဖိုးများ"
api: "RegisterClassExW"
slug_ref: "registerclassexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## WNDCLASSEXW.style — CS_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CS_VREDRAW` | `0x0001` | အမြင့် ပြောင်းရင် ပြန်ဆွဲ |
| `CS_HREDRAW` | `0x0002` | အကျယ် ပြောင်းရင် ပြန်ဆွဲ |
| `CS_DBLCLKS` | `0x0008` | Double-click message ပို့ |
| `CS_OWNDC` | `0x0020` | ကိုယ်ပိုင် DC |
| `CS_CLASSDC` | `0x0040` | Class တစ်ခုလုံး DC မျှသုံး |
| `CS_PARENTDC` | `0x0080` | Parent DC သုံး |
| `CS_NOCLOSE` | `0x0200` | Close ခလုတ် မသုံးရ |
| `CS_SAVEBITS` | `0x0800` | အောက်က ပုံ သိမ်းထား |
| `CS_BYTEALIGNCLIENT` | `0x1000` | Client ကို byte align |
| `CS_BYTEALIGNWINDOW` | `0x2000` | Window ကို byte align |
| `CS_GLOBALCLASS` | `0x4000` | Global class (DLL တွေအတွက်) |
| `CS_IME` | `0x00010000` | IME သုံး |
| `CS_DROPSHADOW` | `0x00020000` | အရိပ်ချ |
