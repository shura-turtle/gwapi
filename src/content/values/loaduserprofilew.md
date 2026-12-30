---
title: "LoadUserProfileW တန်ဖိုးများ"
api: "LoadUserProfileW"
slug_ref: "loaduserprofilew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## PROFILEINFOW.dwFlags — PI_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PI_NOUI` | `0x00000001` | Profile error message dialog တွေ မပြနဲ့။ Service မှာ UI ပြလို့ မရတဲ့အတွက် ဒါ အမြဲ ထည့်သင့်တယ် |
| `PI_APPLYPOLICY` | `0x00000002` | NT4 ခေတ် policy အသုံးချဖို့။ ခုခေတ် Windows မှာ မထောက်ပံ့တော့ဘူး (not supported) — မသုံးနဲ့ |

## Profile အမျိုးအစား — PT_* flag များ (GetProfileType က ပြန်ပေးတာ)

ဒါတွေက dwFlags ထဲ ထည့်ရတာ မဟုတ်ဘူး — load ဖြစ်နေတဲ့ profile က ဘယ်အမျိုးအစားလဲ ဆိုတာ GetProfileType က ဒီ flag တွေနဲ့ ပြန်ပြောတာ။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PT_TEMPORARY` | `0x00000001` | ယာယီ profile — logoff လုပ်ရင် ဖျက်ပစ်မယ် |
| `PT_ROAMING` | `0x00000002` | Roaming profile — server ပေါ်မှာ သိမ်းထားတဲ့ profile |
| `PT_MANDATORY` | `0x00000004` | Mandatory profile — user က ပြင်လို့ မရတဲ့ သတ်မှတ်ပြီး profile |

## hToken မှာ လိုတဲ့ token access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Token ကို ပွားခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | ဒီ user အဖြစ် ဟန်ဆောင်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် မေးခွင့် |
