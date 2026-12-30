---
title: "CheckTokenMembership တန်ဖိုးများ"
api: "CheckTokenMembership"
slug_ref: "checktokenmembership"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## အသုံးများတဲ့ Well-known SID များ

CreateWellKnownSid နဲ့ ဆောက်တဲ့အခါ သုံးတဲ့ အမျိုးအစားနံပါတ်နဲ့ SID စာသားပုံစံ။

| WELL_KNOWN_SID_TYPE | နံပါတ် | SID စာသား | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|---|
| `WinWorldSid` | 1 | `S-1-1-0` | Everyone — လူတိုင်း |
| `WinLocalSystemSid` | 22 | `S-1-5-18` | SYSTEM account |
| `WinBuiltinAdministratorsSid` | 26 | `S-1-5-32-544` | Administrators group (admin စစ်ဖို့ ဒါသုံး) |
| `WinBuiltinUsersSid` | 27 | `S-1-5-32-545` | Users group |
| `WinBuiltinGuestsSid` | 28 | `S-1-5-32-546` | Guests group |
| `WinAccountAdministratorSid` | 43 | `S-1-5-21-...-500` | Built-in Administrator account (RID 500) |
| `WinAccountGuestSid` | 44 | `S-1-5-21-...-501` | Built-in Guest account (RID 501) |
| `WinLocalServiceSid` | 23 | `S-1-5-19` | LOCAL SERVICE account |
| `WinNetworkServiceSid` | 24 | `S-1-5-20` | NETWORK SERVICE account |
| `WinAuthenticatedUserSid` | 17 | `S-1-5-11` | Logon လုပ်ထားတဲ့ user တိုင်း |
| `WinHighLabelSid` | 68 | `S-1-16-12288` | High integrity level |
| `WinMediumLabelSid` | 67 | `S-1-16-8192` | Medium integrity level |
| `WinLowLabelSid` | 66 | `S-1-16-4096` | Low integrity level |

## Token handle မှာ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် |
