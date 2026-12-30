---
title: "UnloadUserProfile တန်ဖိုးများ"
api: "UnloadUserProfile"
slug_ref: "unloaduserprofile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## hToken မှာ လိုတဲ့ token access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Token ကို ပွားခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | ဒီ user အဖြစ် ဟန်ဆောင်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် မေးခွင့် |

## Profile အမျိုးအစား — PT_* flag များ (GetProfileType က ပြန်ပေးတာ)

Unload မလုပ်ခင် profile အမျိုးအစား သိချင်ရင် GetProfileType က ဒီ flag တွေ ပြန်ပေးတယ်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PT_TEMPORARY` | `0x00000001` | ယာယီ profile — unload/logoff မှာ ဖျက်ပစ်မယ် |
| `PT_ROAMING` | `0x00000002` | Roaming profile — unload လုပ်ရင် server ကို ပြန် sync လုပ်တယ် |
| `PT_MANDATORY` | `0x00000004` | Mandatory profile — အပြောင်းအလဲတွေ မသိမ်းဘူး |
