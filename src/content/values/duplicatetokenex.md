---
title: "DuplicateTokenEx တန်ဖိုးများ"
api: "DuplicateTokenEx"
slug_ref: "duplicatetokenex"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## TokenType / ImpersonationLevel တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TokenElevationTypeDefault` | `0x1 (1)` | Default (UAC မရှိ / admin မဟုတ်) |
| `TokenElevationTypeFull` | `0x2 (2)` | Elevated token အပြည့် |
| `TokenElevationTypeLimited` | `0x3 (3)` | Limited token (UAC) |
| `TokenPrimary` | `0x1 (1)` | Primary token |
| `TokenImpersonation` | `0x2 (2)` | Impersonation token |
| `SecurityAnonymous` | `0x0 (0)` | Anonymous |
| `SecurityIdentification` | `0x1 (1)` | Identification |
| `SecurityImpersonation` | `0x2 (2)` | Impersonation |
| `SecurityDelegation` | `0x3 (3)` | Delegation |
| `SECURITY_MANDATORY_UNTRUSTED_RID` | `0x0000` | Untrusted integrity |
| `SECURITY_MANDATORY_LOW_RID` | `0x1000` | Low integrity |
| `SECURITY_MANDATORY_MEDIUM_RID` | `0x2000` | Medium integrity (ပုံမှန် user) |
| `SECURITY_MANDATORY_MEDIUM_PLUS_RID` | `0x2100` | Medium-plus |
| `SECURITY_MANDATORY_HIGH_RID` | `0x3000` | High integrity (admin) |
| `SECURITY_MANDATORY_SYSTEM_RID` | `0x4000` | System integrity |
| `SECURITY_MANDATORY_PROTECTED_PROCESS_RID` | `0x5000` | Protected process |

## dwDesiredAccess — TOKEN_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Primary token တပ်ခွင့် |
| `TOKEN_DUPLICATE` | `0x0002` | ပွားခွင့် |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate ခွင့် |
| `TOKEN_QUERY` | `0x0008` | မေးခွင့် |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Source မေးခွင့် |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Privilege ပြင်ခွင့် |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Group ပြင်ခွင့် |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Default ပြင်ခွင့် |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Session ID ပြင်ခွင့် |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | အကုန် |
| `TOKEN_READ` | `0x20008` | ဖတ်ခွင့် အစုံ |
| `TOKEN_WRITE` | `0x200E0` | ရေးခွင့် အစုံ |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL |
