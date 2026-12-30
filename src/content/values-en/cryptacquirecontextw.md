---
title: "CryptAcquireContextW values"
api: "CryptAcquireContextW"
slug_ref: "cryptacquirecontextw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwProvType — all PROV_*

| Name | Hex | Meaning |
|---|---|---|
| `PROV_RSA_FULL` | `0x1 (1)` | RSA full provider |
| `PROV_RSA_SIG` | `0x2 (2)` | RSA signature |
| `PROV_DSS` | `0x3 (3)` | DSS |
| `PROV_FORTEZZA` | `0x4 (4)` | Fortezza |
| `PROV_MS_EXCHANGE` | `0x5 (5)` | MS Exchange |
| `PROV_SSL` | `0x6 (6)` | SSL |
| `PROV_RSA_SCHANNEL` | `0xC (12)` | RSA Schannel |
| `PROV_DSS_DH` | `0xD (13)` | DSS/DH |
| `PROV_EC_ECDSA_SIG` | `0xE (14)` | ECDSA |
| `PROV_EC_ECNRA_SIG` | `0xF (15)` | ECNRA |
| `PROV_EC_ECDSA_FULL` | `0x10 (16)` | ECDSA full |
| `PROV_EC_ECNRA_FULL` | `0x11 (17)` | ECNRA full |
| `PROV_DH_SCHANNEL` | `0x12 (18)` | DH Schannel |
| `PROV_SPYRUS_LYNKS` | `0x14 (20)` | Spyrus Lynks |
| `PROV_RNG` | `0x15 (21)` | Random number generator |
| `PROV_INTEL_SEC` | `0x16 (22)` | Intel security |
| `PROV_REPLACE_OWF` | `0x17 (23)` | Replace OWF |
| `PROV_RSA_AES` | `0x18 (24)` | RSA + AES (most common) |

## dwFlags — CRYPT_* flags

| Name | Hex | Meaning |
|---|---|---|
| `CRYPT_VERIFYCONTEXT` | `0xF0000000` | No key use, hash/encrypt only (most common) |
| `CRYPT_NEWKEYSET` | `0x00000008` | Create a new key container |
| `CRYPT_DELETEKEYSET` | `0x00000010` | Delete the key container |
| `CRYPT_MACHINE_KEYSET` | `0x00000020` | Key for the whole machine |
| `CRYPT_SILENT` | `0x00000040` | Do not show dialogs |
| `CRYPT_DEFAULT_CONTAINER_OPTIONAL` | `0x00000080` | It is fine if there is no default container |
