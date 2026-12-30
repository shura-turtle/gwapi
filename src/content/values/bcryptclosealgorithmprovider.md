---
title: "BCryptCloseAlgorithmProvider တန်ဖိုးများ"
api: "BCryptCloseAlgorithmProvider"
slug_ref: "bcryptclosealgorithmprovider"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## pszAlgId — algorithm နာမည် စာသားများ

| တန်ဖိုးနာမည် | စာသား တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `BCRYPT_RSA_ALGORITHM` | `L"RSA"` | RSA |
| `BCRYPT_RSA_SIGN_ALGORITHM` | `L"RSA_SIGN"` | RSA signature |
| `BCRYPT_DH_ALGORITHM` | `L"DH"` | Diffie-Hellman |
| `BCRYPT_DSA_ALGORITHM` | `L"DSA"` | DSA |
| `BCRYPT_RC2_ALGORITHM` | `L"RC2"` | RC2 |
| `BCRYPT_RC4_ALGORITHM` | `L"RC4"` | RC4 |
| `BCRYPT_AES_ALGORITHM` | `L"AES"` | AES (အသုံးအများဆုံး) |
| `BCRYPT_DES_ALGORITHM` | `L"DES"` | DES |
| `BCRYPT_DESX_ALGORITHM` | `L"DESX"` | DESX |
| `BCRYPT_3DES_ALGORITHM` | `L"3DES"` | 3DES |
| `BCRYPT_3DES_112_ALGORITHM` | `L"3DES_112"` | 3DES 112-bit |
| `BCRYPT_MD2_ALGORITHM` | `L"MD2"` | MD2 hash |
| `BCRYPT_MD4_ALGORITHM` | `L"MD4"` | MD4 hash |
| `BCRYPT_MD5_ALGORITHM` | `L"MD5"` | MD5 hash |
| `BCRYPT_SHA1_ALGORITHM` | `L"SHA1"` | SHA-1 hash |
| `BCRYPT_SHA256_ALGORITHM` | `L"SHA256"` | SHA-256 hash |
| `BCRYPT_SHA384_ALGORITHM` | `L"SHA384"` | SHA-384 hash |
| `BCRYPT_SHA512_ALGORITHM` | `L"SHA512"` | SHA-512 hash |
| `BCRYPT_AES_GMAC_ALGORITHM` | `L"AES-GMAC"` | AES-GMAC |
| `BCRYPT_AES_CMAC_ALGORITHM` | `L"AES-CMAC"` | AES-CMAC |
| `BCRYPT_ECDSA_P256_ALGORITHM` | `L"ECDSA_P256"` | ECDSA P-256 |
| `BCRYPT_ECDSA_P384_ALGORITHM` | `L"ECDSA_P384"` | ECDSA P-384 |
| `BCRYPT_ECDSA_P521_ALGORITHM` | `L"ECDSA_P521"` | ECDSA P-521 |
| `BCRYPT_ECDH_P256_ALGORITHM` | `L"ECDH_P256"` | ECDH P-256 |
| `BCRYPT_ECDH_P384_ALGORITHM` | `L"ECDH_P384"` | ECDH P-384 |
| `BCRYPT_ECDH_P521_ALGORITHM` | `L"ECDH_P521"` | ECDH P-521 |
| `BCRYPT_RNG_ALGORITHM` | `L"RNG"` | Random number generator |
| `BCRYPT_RNG_DUAL_EC_ALGORITHM` | `L"DUALECRNG"` | Dual EC RNG |
| `BCRYPT_RNG_FIPS186_DSA_ALGORITHM` | `L"FIPS186DSARNG"` | FIPS186 DSA RNG |
| `BCRYPT_SP800_108_CTR_HMAC_ALGORITHM` | `L"SP800_108_CTR_HMAC"` | KDF SP800-108 |
| `BCRYPT_SP800_56A_CONCAT_ALGORITHM` | `L"SP800_56A_CONCAT"` | KDF SP800-56A |
| `BCRYPT_PBKDF2_ALGORITHM` | `L"PBKDF2"` | PBKDF2 password KDF |
| `BCRYPT_CAPI_KDF_ALGORITHM` | `L"CAPI_KDF"` | CAPI KDF |
| `BCRYPT_TLS1_1_KDF_ALGORITHM` | `L"TLS1_1_KDF"` | TLS 1.1 KDF |
| `BCRYPT_TLS1_2_KDF_ALGORITHM` | `L"TLS1_2_KDF"` | TLS 1.2 KDF |
| `BCRYPT_X963_KDF_ALGORITHM` | `L"X963_KDF"` | X9.63 KDF |
| `BCRYPT_X942_KDF_ALGORITHM` | `L"X942_KDF"` | X9.42 KDF |
| `BCRYPT_HKDF_ALGORITHM` | `L"HKDF"` | HKDF |
| `BCRYPT_TLS1_3_KDF_ALGORITHM` | `L"TLS1_3_KDF"` | TLS 1.3 KDF |

## dwFlags — BCRYPT_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `BCRYPT_ALG_HANDLE_HMAC_FLAG` | `0x00000008` | HMAC အဖြစ် သုံး (hash algorithm ဖွင့်တဲ့အခါ) |
| `BCRYPT_HASH_REUSABLE_FLAG` | `0x00000020` | Hash object ပြန်သုံးလို့ရ |
| `BCRYPT_PROV_DISPATCH` | `0x00000001` | Provider dispatch |
| `BCRYPT_BLOCK_PADDING` | `0x00000001` | Block padding ထည့် (encrypt/decrypt) |
| `BCRYPT_PAD_NONE` | `0x00000001` | Padding မထည့် |
| `BCRYPT_PAD_PKCS1` | `0x00000002` | PKCS#1 padding |
| `BCRYPT_PAD_OAEP` | `0x00000004` | OAEP padding |
| `BCRYPT_PAD_PSS` | `0x00000008` | PSS padding (signature) |
| `BCRYPT_USE_SYSTEM_PREFERRED_RNG` | `0x00000002` | System RNG သုံး (BCryptGenRandom) |
| `BCRYPT_RNG_USE_ENTROPY_IN_BUFFER` | `0x00000001` | Buffer ထဲက entropy သုံး |
