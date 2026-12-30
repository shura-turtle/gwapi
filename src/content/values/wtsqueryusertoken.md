---
title: "WTSQueryUserToken တန်ဖိုးများ"
api: "WTSQueryUserToken"
slug_ref: "wtsqueryusertoken"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Session အထူးတန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| Session `0` | `0x00000000` | Service တွေရဲ့ session။ User logon မရှိလို့ token မရဘူး |
| `WTS_CURRENT_SESSION` | `0xFFFFFFFF` (-1) | လက်ရှိ session (WTS API အချို့မှာ သုံးတယ်) |

## လိုတဲ့ privilege နဲ့ ကျတတ်တဲ့ error များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SE_TCB_NAME` (SeTcbPrivilege) | — | “Act as part of the operating system” အခွင့်။ LocalSystem မှာ ပုံမှန် ပါတယ် |
| `ERROR_PRIVILEGE_NOT_HELD` | `1314` (`0x522`) | SeTcbPrivilege မရှိဘူး / LocalSystem မဟုတ်ဘူး |
| `ERROR_NO_TOKEN` | `1008` (`0x3F0`) | အဲဒီ session မှာ logon လုပ်ထားတဲ့ user မရှိဘူး |
| `ERROR_ACCESS_DENIED` | `5` (`0x5`) | အခွင့် မလုံလောက်ဘူး |

## ပြန်ရတဲ့ token မှာ ပါတဲ့ access (ပုံမှန်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် မေးခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ပွားခွင့် (DuplicateTokenEx အတွက်) |
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Process အသစ်ကို ဒီ token တပ်ပေးခွင့် (CreateProcessAsUserW အတွက်) |
