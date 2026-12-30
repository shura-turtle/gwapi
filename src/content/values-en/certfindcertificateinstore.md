---
title: "CertFindCertificateInStore Values"
api: "CertFindCertificateInStore"
slug_ref: "certfindcertificateinstore"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFindType — all CERT_FIND_* values

| Name | Hex | Meaning |
|---|---|---|
| `CERT_FIND_ANY` | `0x0 (0)` | Any certificate |
| `CERT_FIND_CERT_ID` | `0x00010000` | Search by certificate ID |
| `CERT_FIND_CTL_USAGE` | `0x000A0000` | Search by CTL usage |
| `CERT_FIND_ENHKEY_USAGE` | `0x000A0000` | Search by enhanced key usage |
| `CERT_FIND_EXISTING` | `0x000D0000` | Search for an existing one |
| `CERT_FIND_HASH` | `0x00010000` | Search by hash |
| `CERT_FIND_ISSUER_ATTR` | `0x00020000` | Search by issuer attribute |
| `CERT_FIND_ISSUER_NAME` | `0x00020004` | Search by issuer name |
| `CERT_FIND_ISSUER_OF` | `0x000C0000` | Search for the issuer of this certificate |
| `CERT_FIND_ISSUER_STR_W` | `0x00020008` | Search by issuer string (Unicode) |
| `CERT_FIND_ISSUER_STR_A` | `0x00020007` | Search by issuer string (ANSI) |
| `CERT_FIND_KEY_IDENTIFIER` | `0x000F0000` | Search by key identifier |
| `CERT_FIND_KEY_SPEC` | `0x00090000` | Search by key spec |
| `CERT_FIND_MD5_HASH` | `0x00040000` | Search by MD5 hash |
| `CERT_FIND_PROPERTY` | `0x00050000` | Search by property |
| `CERT_FIND_PUBLIC_KEY` | `0x00060000` | Search by public key |
| `CERT_FIND_SHA1_HASH` | `0x00010000` | Search by SHA-1 hash |
| `CERT_FIND_SIGNATURE_HASH` | `0x000E0000` | Search by signature hash |
| `CERT_FIND_SUBJECT_ATTR` | `0x00030000` | Search by subject attribute |
| `CERT_FIND_SUBJECT_CERT` | `0x000B0000` | Search for a subject certificate |
| `CERT_FIND_SUBJECT_NAME` | `0x00030004` | Search by subject name |
| `CERT_FIND_SUBJECT_STR_W` | `0x00030008` | Search by subject string (Unicode) |
| `CERT_FIND_SUBJECT_STR_A` | `0x00030007` | Search by subject string (ANSI) |
| `CERT_FIND_OPTIONAL_ENHKEY_USAGE_FLAG` | `0x1 (1)` | Enhanced key usage optional |
| `CERT_FIND_EXT_ONLY_ENHKEY_USAGE_FLAG` | `0x2 (2)` | Search only in the extension |
| `CERT_FIND_PROP_ONLY_ENHKEY_USAGE_FLAG` | `0x4 (4)` | Search only in the property |
| `CERT_FIND_NO_ENHKEY_USAGE_FLAG` | `0x8 (8)` | Search for ones without enhanced key usage |
| `CERT_FIND_OR_ENHKEY_USAGE_FLAG` | `0x10 (16)` | Search with OR |
| `CERT_FIND_VALID_ENHKEY_USAGE_FLAG` | `0x20 (32)` | Only valid usage |
