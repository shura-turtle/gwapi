---
title: "CryptHashData တန်ဖိုးများ"
api: "CryptHashData"
slug_ref: "crypthashdata"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Algorithm ID — CALG_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CALG_MD2` | `0x00008001` | MD2 hash |
| `CALG_MD4` | `0x00008002` | MD4 hash |
| `CALG_MD5` | `0x00008003` | MD5 hash |
| `CALG_SHA / CALG_SHA1` | `0x00008004` | SHA-1 hash |
| `CALG_MAC` | `0x00008005` | MAC |
| `CALG_RSA_SIGN` | `0x00002400` | RSA signature |
| `CALG_DSS_SIGN` | `0x00002200` | DSS signature |
| `CALG_RSA_KEYX` | `0x0000A400` | RSA key exchange |
| `CALG_DES` | `0x00006601` | DES |
| `CALG_3DES_112` | `0x00006609` | 3DES 112-bit |
| `CALG_3DES` | `0x00006603` | 3DES |
| `CALG_RC2` | `0x00006602` | RC2 |
| `CALG_RC4` | `0x00006801` | RC4 |
| `CALG_SEAL` | `0x00006802` | SEAL |
| `CALG_DH_SF` | `0x0000AA01` | DH store-and-forward |
| `CALG_DH_EPHEM` | `0x0000AA02` | DH ephemeral |
| `CALG_AGREEDKEY_ANY` | `0x0000AA03` | Agreed key |
| `CALG_KEA_KEYX` | `0x0000A400` | KEA key exchange |
| `CALG_HUGHES_MD5` | `0x0000A003` | Hughes MD5 |
| `CALG_SKIPJACK` | `0x0000660A` | Skipjack |
| `CALG_TEK` | `0x0000660B` | TEK |
| `CALG_CYLINK_MEK` | `0x0000660C` | Cylink MEK |
| `CALG_SSL3_SHAMD5` | `0x00008008` | SSL3 SHA+MD5 |
| `CALG_SSL3_MASTER` | `0x00004C01` | SSL3 master |
| `CALG_SCHANNEL_MASTER_HASH` | `0x00004C02` | Schannel master hash |
| `CALG_SCHANNEL_MAC_KEY` | `0x00004C03` | Schannel MAC key |
| `CALG_SCHANNEL_ENC_KEY` | `0x00004C04` | Schannel encryption key |
| `CALG_PCT1_MASTER` | `0x00004C05` | PCT1 master |
| `CALG_SSL2_MASTER` | `0x00004C06` | SSL2 master |
| `CALG_TLS1_MASTER` | `0x00004C07` | TLS1 master |
| `CALG_RC5` | `0x0000660D` | RC5 |
| `CALG_HMAC` | `0x00008009` | HMAC |
| `CALG_TLS1PRF` | `0x0000800A` | TLS1 PRF |
| `CALG_HASH_REPLACE_OWF` | `0x0000800B` | Hash replace OWF |
| `CALG_AES_128` | `0x0000660E` | AES 128-bit |
| `CALG_AES_192` | `0x0000660F` | AES 192-bit |
| `CALG_AES_256` | `0x00006610` | AES 256-bit |
| `CALG_AES` | `0x00006611` | AES |
| `CALG_SHA_256` | `0x0000800C` | SHA-256 |
| `CALG_SHA_384` | `0x0000800D` | SHA-384 |
| `CALG_SHA_512` | `0x0000800E` | SHA-512 |
| `CALG_ECDH` | `0x0000AE01` | ECDH |
| `CALG_ECMQV` | `0x0000AE02` | ECMQV |
| `CALG_ECDSA` | `0x00002203` | ECDSA |

## dwFlags

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CRYPT_OAEP` | `0x00000040` | OAEP padding (RSA) |
| `CRYPT_DECRYPT_RSA_NO_PADDING_CHECK` | `0x00000020` | Padding မစစ်နဲ့ |
| `CRYPT_SECRETDIGEST` | `0x00000001` | Secret digest |
| `CRYPT_OWF_REPL_LM_HASH` | `0x00000001` | LM hash အစားထိုး |
| `CRYPT_LITTLE_ENDIAN` | `0x00000001` | Little-endian |
| `CRYPT_NOHASHOID` | `0x00000001` | Hash OID မထည့်နဲ့ |
| `CRYPT_TYPE2_FORMAT` | `0x00000002` | Type 2 format |
| `CRYPT_X931_FORMAT` | `0x00000004` | X9.31 format |
| `CRYPT_RSA_NO_PADDING_CHECK` | `0x00000020` | RSA padding မစစ်နဲ့ |
