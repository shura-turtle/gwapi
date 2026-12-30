---
title: "AdjustTokenGroups တန်ဖိုးများ"
api: "AdjustTokenGroups"
slug_ref: "adjusttokengroups"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TOKEN_GROUPS struct ပုံစံ

```c
typedef struct _TOKEN_GROUPS {
  DWORD              GroupCount;  /* စာရင်းထဲက group အရေအတွက် */
  SID_AND_ATTRIBUTES Groups[1];   /* group array (အရေအတွက်အလိုက် ရှည်တယ်) */
} TOKEN_GROUPS;

typedef struct _SID_AND_ATTRIBUTES {
  PSID  Sid;         /* group ရဲ့ SID လိပ်စာ */
  DWORD Attributes;  /* အောက်က SE_GROUP_* တန်ဖိုးများ */
} SID_AND_ATTRIBUTES;
```

Group ပိတ်ချင်ရင် Attributes မှာ `SE_GROUP_ENABLED` ကို ဖြုတ်ပြီး (0 ထားပြီး) ပေး၊ ဖွင့်ချင်ရင် `SE_GROUP_ENABLED` ထည့်ပေး။

## Attributes — SE_GROUP_* တန်ဖိုးအကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SE_GROUP_MANDATORY` | `0x00000001` | ဒီ group ကို ပိတ်လို့ မရဘူး (အမြဲပါနေရမယ်) |
| `SE_GROUP_ENABLED_BY_DEFAULT` | `0x00000002` | မူလအတိုင်း ဖွင့်ထားတဲ့ group |
| `SE_GROUP_ENABLED` | `0x00000004` | လက်ရှိ ဖွင့်ထားတယ် — access စစ်တဲ့အခါ ဒီ group ကို သုံးတယ် |
| `SE_GROUP_OWNER` | `0x00000008` | Object ပိုင်ရှင် ဖြစ်လို့ရတဲ့ group |
| `SE_GROUP_USE_FOR_DENY_ONLY` | `0x00000010` | Deny-only — တားဖို့ပဲ သုံးရ၊ ပြန်ဖွင့်လို့ မရဘူး |
| `SE_GROUP_INTEGRITY` | `0x00000020` | Integrity level SID |
| `SE_GROUP_INTEGRITY_ENABLED` | `0x00000040` | Integrity SID ကို ဖွင့်ထားတယ် |
| `SE_GROUP_RESOURCE` | `0x20000000` | Resource group (domain local group) |
| `SE_GROUP_LOGON_ID` | `0xC0000000` | Logon session SID |

## Token handle မှာ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group ဖွင့်/ပိတ်ခွင့် |
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် (group စာရင်း အရင်ဖတ်ဖို့ လိုတတ်တယ်) |
