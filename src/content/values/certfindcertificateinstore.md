---
title: "CertFindCertificateInStore တန်ဖိုးများ"
api: "CertFindCertificateInStore"
slug_ref: "certfindcertificateinstore"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFindType — CERT_FIND_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CERT_FIND_ANY` | `0x0 (0)` | ဘယ် certificate မဆို |
| `CERT_FIND_CERT_ID` | `0x00010000` | Certificate ID နဲ့ ရှာ |
| `CERT_FIND_CTL_USAGE` | `0x000A0000` | CTL usage နဲ့ ရှာ |
| `CERT_FIND_ENHKEY_USAGE` | `0x000A0000` | Enhanced key usage နဲ့ ရှာ |
| `CERT_FIND_EXISTING` | `0x000D0000` | ရှိပြီးသား ရှာ |
| `CERT_FIND_HASH` | `0x00010000` | Hash နဲ့ ရှာ |
| `CERT_FIND_ISSUER_ATTR` | `0x00020000` | Issuer attribute နဲ့ ရှာ |
| `CERT_FIND_ISSUER_NAME` | `0x00020004` | Issuer နာမည်နဲ့ ရှာ |
| `CERT_FIND_ISSUER_OF` | `0x000C0000` | ဒီ certificate ရဲ့ issuer ရှာ |
| `CERT_FIND_ISSUER_STR_W` | `0x00020008` | Issuer စာသားနဲ့ ရှာ (Unicode) |
| `CERT_FIND_ISSUER_STR_A` | `0x00020007` | Issuer စာသားနဲ့ ရှာ (ANSI) |
| `CERT_FIND_KEY_IDENTIFIER` | `0x000F0000` | Key identifier နဲ့ ရှာ |
| `CERT_FIND_KEY_SPEC` | `0x00090000` | Key spec နဲ့ ရှာ |
| `CERT_FIND_MD5_HASH` | `0x00040000` | MD5 hash နဲ့ ရှာ |
| `CERT_FIND_PROPERTY` | `0x00050000` | Property နဲ့ ရှာ |
| `CERT_FIND_PUBLIC_KEY` | `0x00060000` | Public key နဲ့ ရှာ |
| `CERT_FIND_SHA1_HASH` | `0x00010000` | SHA-1 hash နဲ့ ရှာ |
| `CERT_FIND_SIGNATURE_HASH` | `0x000E0000` | Signature hash နဲ့ ရှာ |
| `CERT_FIND_SUBJECT_ATTR` | `0x00030000` | Subject attribute နဲ့ ရှာ |
| `CERT_FIND_SUBJECT_CERT` | `0x000B0000` | Subject certificate ရှာ |
| `CERT_FIND_SUBJECT_NAME` | `0x00030004` | Subject နာမည်နဲ့ ရှာ |
| `CERT_FIND_SUBJECT_STR_W` | `0x00030008` | Subject စာသားနဲ့ ရှာ (Unicode) |
| `CERT_FIND_SUBJECT_STR_A` | `0x00030007` | Subject စာသားနဲ့ ရှာ (ANSI) |
| `CERT_FIND_OPTIONAL_ENHKEY_USAGE_FLAG` | `0x1 (1)` | Enhanced key usage optional |
| `CERT_FIND_EXT_ONLY_ENHKEY_USAGE_FLAG` | `0x2 (2)` | Extension ထဲကပဲ ရှာ |
| `CERT_FIND_PROP_ONLY_ENHKEY_USAGE_FLAG` | `0x4 (4)` | Property ထဲကပဲ ရှာ |
| `CERT_FIND_NO_ENHKEY_USAGE_FLAG` | `0x8 (8)` | Enhanced key usage မပါတာ ရှာ |
| `CERT_FIND_OR_ENHKEY_USAGE_FLAG` | `0x10 (16)` | OR နဲ့ ရှာ |
| `CERT_FIND_VALID_ENHKEY_USAGE_FLAG` | `0x20 (32)` | မှန်တဲ့ usage ပဲ |
