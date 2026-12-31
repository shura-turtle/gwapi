---
title: "WinHttpSetCredentials တန်ဖိုးများ"
api: "WinHttpSetCredentials"
slug_ref: "winhttpsetcredentials"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## AuthTargets

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTH_TARGET_SERVER` | `0x0 (0)` | Server အတွက် credential |
| `WINHTTP_AUTH_TARGET_PROXY` | `0x1 (1)` | Proxy အတွက် credential |

## AuthScheme — WINHTTP_AUTH_SCHEME_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTH_SCHEME_BASIC` | `0x00000001` | Basic (base64 — HTTPS လိုတယ်) |
| `WINHTTP_AUTH_SCHEME_NTLM` | `0x00000002` | NTLM |
| `WINHTTP_AUTH_SCHEME_PASSPORT` | `0x00000004` | Passport (ခေတ်ဟောင်း) |
| `WINHTTP_AUTH_SCHEME_DIGEST` | `0x00000008` | Digest |
| `WINHTTP_AUTH_SCHEME_NEGOTIATE` | `0x00000010` | Negotiate (Kerberos/NTLM) |
