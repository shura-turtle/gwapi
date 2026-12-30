---
title: "LogonUserW တန်ဖိုးများ"
api: "LogonUserW"
slug_ref: "logonuserw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwLogonType — LOGON32_LOGON_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `LOGON32_LOGON_INTERACTIVE` | `0x2 (2)` | Interactive logon (desktop) |
| `LOGON32_LOGON_NETWORK` | `0x3 (3)` | Network logon |
| `LOGON32_LOGON_BATCH` | `0x4 (4)` | Batch logon |
| `LOGON32_LOGON_SERVICE` | `0x5 (5)` | Service logon |
| `LOGON32_LOGON_UNLOCK` | `0x7 (7)` | Unlock logon |
| `LOGON32_LOGON_NETWORK_CLEARTEXT` | `0x8 (8)` | Network cleartext |
| `LOGON32_LOGON_NEW_CREDENTIALS` | `0x9 (9)` | Credential အသစ် (runas /netonly) |

## dwLogonProvider — LOGON32_PROVIDER_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `LOGON32_PROVIDER_DEFAULT` | `0x0 (0)` | Default provider |
| `LOGON32_PROVIDER_WINNT35` | `0x1 (1)` | Windows NT 3.5 |
| `LOGON32_PROVIDER_WINNT40` | `0x2 (2)` | Windows NT 4.0 |
| `LOGON32_PROVIDER_WINNT50` | `0x3 (3)` | Windows 2000+ (Kerberos/Negotiate) |
| `LOGON32_PROVIDER_VIRTUAL` | `0x4 (4)` | Virtual account |
