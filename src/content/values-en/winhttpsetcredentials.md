---
title: "WinHttpSetCredentials Values"
api: "WinHttpSetCredentials"
slug_ref: "winhttpsetcredentials"
---

All the values used on this page are collected here — no need to look elsewhere.

## AuthTargets

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTH_TARGET_SERVER` | `0x0 (0)` | Credentials for the server |
| `WINHTTP_AUTH_TARGET_PROXY` | `0x1 (1)` | Credentials for the proxy |

## AuthScheme — WINHTTP_AUTH_SCHEME_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_AUTH_SCHEME_BASIC` | `0x00000001` | Basic (base64 — needs HTTPS) |
| `WINHTTP_AUTH_SCHEME_NTLM` | `0x00000002` | NTLM |
| `WINHTTP_AUTH_SCHEME_PASSPORT` | `0x00000004` | Passport (legacy) |
| `WINHTTP_AUTH_SCHEME_DIGEST` | `0x00000008` | Digest |
| `WINHTTP_AUTH_SCHEME_NEGOTIATE` | `0x00000010` | Negotiate (Kerberos/NTLM) |
