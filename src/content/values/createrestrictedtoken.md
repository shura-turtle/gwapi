---
title: "CreateRestrictedToken တန်ဖိုးများ"
api: "CreateRestrictedToken"
slug_ref: "createrestrictedtoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Flags — တန်ဖိုးအကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `DISABLE_MAX_PRIVILEGE` | `0x00000001` | Privilege အကုန်လုံးနီးပါး ဖြုတ်ပစ်တယ် (SeChangeNotifyPrivilege တစ်ခုပဲ ကျန်တယ်) |
| `SANDBOX_INERT` | `0x00000002` | Token ကို sandbox-inert လို့ မှတ်တယ် — AppLocker/software restriction policy တွေ ဒီ token ကို ထပ်မစစ်တော့ဘူး |
| `LUA_TOKEN` | `0x00000004` | UAC limited token ပုံစံ — admin group ကို deny-only လုပ်, admin privilege တွေ ဖြုတ်တယ် |
| `WRITE_RESTRICTED` | `0x00000008` | Restricting SID စစ်ဆေးမှုကို write access အတွက်ပဲ သုံးတယ် (ဖတ်တာကို မကန့်သတ်ဘူး) |

Flag တွေကို `|` နဲ့ တွဲသုံးလို့ရတယ်။ ဥပမာ `DISABLE_MAX_PRIVILEGE | LUA_TOKEN` = `0x5`။

## SID_AND_ATTRIBUTES.Attributes — SE_GROUP_* တန်ဖိုးများ

SidsToDisable / SidsToRestrict array ထဲက Attributes field မှာ သုံးတယ်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SE_GROUP_MANDATORY` | `0x00000001` | ဒီ group ကို ပိတ်လို့ မရဘူး (အမြဲပါ) |
| `SE_GROUP_ENABLED_BY_DEFAULT` | `0x00000002` | မူလအတိုင်း ဖွင့်ထားတဲ့ group |
| `SE_GROUP_ENABLED` | `0x00000004` | လက်ရှိ ဖွင့်ထားတယ် — access စစ်တဲ့အခါ သုံးတယ် |
| `SE_GROUP_OWNER` | `0x00000008` | Object ပိုင်ရှင် ဖြစ်လို့ရတဲ့ group |
| `SE_GROUP_USE_FOR_DENY_ONLY` | `0x00000010` | Deny-only — တားဖို့ပဲ သုံးရ၊ ခွင့်ပြုဖို့ မသုံးရ။ SidsToDisable နဲ့ ပိတ်တဲ့ group တွေ ဒီပုံစံ ဖြစ်သွားတယ် |
| `SE_GROUP_INTEGRITY` | `0x00000020` | Integrity level SID |
| `SE_GROUP_INTEGRITY_ENABLED` | `0x00000040` | Integrity SID ကို ဖွင့်ထားတယ် |
| `SE_GROUP_RESOURCE` | `0x20000000` | Resource group (domain local group) |
| `SE_GROUP_LOGON_ID` | `0xC0000000` | Logon session SID |

## မူလ token မှာ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Token ပွားယူခွင့် |
