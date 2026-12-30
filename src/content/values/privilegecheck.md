---
title: "PrivilegeCheck တန်ဖိုးများ"
api: "PrivilegeCheck"
slug_ref: "privilegecheck"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## PRIVILEGE_SET struct ပုံစံ

```c
typedef struct _PRIVILEGE_SET {
  DWORD               PrivilegeCount;  /* စာရင်းထဲက privilege အရေအတွက် */
  DWORD               Control;         /* အောက်က Control တန်ဖိုး */
  LUID_AND_ATTRIBUTES Privilege[1];    /* privilege array (အရေအတွက်အလိုက် ရှည်တယ်) */
} PRIVILEGE_SET;

typedef struct _LUID_AND_ATTRIBUTES {
  LUID  Luid;        /* privilege ရဲ့ LUID နံပါတ် */
  DWORD Attributes;  /* အောက်က SE_PRIVILEGE_* တန်ဖိုးများ */
} LUID_AND_ATTRIBUTES;
```

## Control တန်ဖိုး

| တန်ဖိုးနာမည် | နံပါတ် | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| (0 — flag မထည့်တာ) | 0 | စာရင်းထဲက တစ်ခုခု ရှိရင် ရပြီ (OR သဘော) |
| `PRIVILEGE_SET_ALL_NECESSARY` | 1 | စာရင်းထဲက အကုန်လုံး ရှိမှ ရမယ် (AND သဘော) |

## Attributes — SE_PRIVILEGE_* တန်ဖိုးအကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SE_PRIVILEGE_ENABLED_BY_DEFAULT` | `0x00000001` | မူလအတိုင်း ဖွင့်ထားတဲ့ privilege |
| `SE_PRIVILEGE_ENABLED` | `0x00000002` | လက်ရှိ ဖွင့်ထားတယ် — ဒါမှ အလုပ်လုပ်တယ် |
| `SE_PRIVILEGE_REMOVED` | `0x00000004` | ဖြုတ်ပစ်လိုက်ပြီ (AdjustTokenPrivileges မှာ သုံး) |
| `SE_PRIVILEGE_USED_FOR_ACCESS` | `0x80000000` | ဒီ privilege ကို access ရဖို့ တကယ်သုံးလိုက်တယ် (စစ်ပြီးရင် Windows က မှတ်ပေးတယ်) |

## Token handle မှာ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် |
