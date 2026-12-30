---
title: "CryptAcquireContextW တန်ဖိုးများ"
api: "CryptAcquireContextW"
slug_ref: "cryptacquirecontextw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwProvType — PROV_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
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
| `PROV_RSA_AES` | `0x18 (24)` | RSA + AES (အသုံးအများဆုံး) |

## dwFlags — CRYPT_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CRYPT_VERIFYCONTEXT` | `0xF0000000` | Key မသုံးဘူး၊ hash/encrypt ပဲ (အသုံးအများဆုံး) |
| `CRYPT_NEWKEYSET` | `0x00000008` | Key container အသစ် လုပ် |
| `CRYPT_DELETEKEYSET` | `0x00000010` | Key container ဖျက် |
| `CRYPT_MACHINE_KEYSET` | `0x00000020` | စက်တစ်ခုလုံးအတွက် key |
| `CRYPT_SILENT` | `0x00000040` | Dialog မပြနဲ့ |
| `CRYPT_DEFAULT_CONTAINER_OPTIONAL` | `0x00000080` | Default container မရှိလည်း ရတယ် |
