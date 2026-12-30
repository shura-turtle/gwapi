---
title: "NCryptOpenStorageProvider တန်ဖိုးများ"
api: "NCryptOpenStorageProvider"
slug_ref: "ncryptopenstorageprovider"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — NCRYPT_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `NCRYPT_SILENT_FLAG` | `0x00000040` | Dialog မပြနဲ့ |
| `NCRYPT_OVERWRITE_KEY_FLAG` | `0x00000080` | ရှိပြီးသား key ကို အစားထိုး |
| `NCRYPT_MACHINE_KEY_FLAG` | `0x00000020` | စက်တစ်ခုလုံးအတွက် key |
| `NCRYPT_DO_NOT_FINALIZE_FLAG` | `0x00000400` | Finalize မလုပ်နဲ့ |
| `NCRYPT_PERSIST_ONLY_FLAG` | `0x40000000` | Persist ပဲလုပ် |
| `NCRYPT_REGISTER_NOTIFY_FLAG` | `0x00000001` | အသိပေးဖို့ မှတ်ထား |
| `NCRYPT_UNREGISTER_NOTIFY_FLAG` | `0x00000002` | အသိပေးတာ ဖြုတ် |
| `NCRYPT_PAD_PKCS1_FLAG` | `0x00000002` | PKCS#1 padding |
| `NCRYPT_PAD_OAEP_FLAG` | `0x00000004` | OAEP padding |
| `NCRYPT_PAD_PSS_FLAG` | `0x00000008` | PSS padding |
| `NCRYPT_NO_PADDING_FLAG` | `0x00000001` | Padding မထည့် |
| `AT_KEYEXCHANGE` | `0x1 (1)` | Key exchange key |
| `AT_SIGNATURE` | `0x2 (2)` | Signature key |
| `NCRYPT_ALLOW_EXPORT_FLAG` | `0x00000001` | Key export ခွင့်ပြု |
| `NCRYPT_ALLOW_PLAINTEXT_EXPORT_FLAG` | `0x00000002` | Plaintext export ခွင့်ပြု |
| `NCRYPT_ALLOW_ARCHIVING_FLAG` | `0x00000004` | Archive ခွင့်ပြု |
| `NCRYPT_ALLOW_PLAINTEXT_ARCHIVING_FLAG` | `0x00000008` | Plaintext archive ခွင့်ပြု |

## Provider / algorithm နာမည်များ

| တန်ဖိုးနာမည် | စာသား တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MS_KEY_STORAGE_PROVIDER` | `L"Microsoft Software Key Storage Provider"` | ပုံမှန် software KSP |
| `MS_SMART_CARD_KEY_STORAGE_PROVIDER` | `L"Microsoft Smart Card Key Storage Provider"` | Smart card KSP |
| `MS_PLATFORM_CRYPTO_PROVIDER` | `L"Microsoft Platform Crypto Provider"` | TPM platform provider |
| `NCRYPT_RSA_ALGORITHM` | `L"RSA"` | RSA |
| `NCRYPT_ECDSA_P256_ALGORITHM` | `L"ECDSA_P256"` | ECDSA P-256 |
| `NCRYPT_ECDH_P256_ALGORITHM` | `L"ECDH_P256"` | ECDH P-256 |
| `NCRYPT_DH_ALGORITHM` | `L"DH"` | Diffie-Hellman |
| `NCRYPT_DSA_ALGORITHM` | `L"DSA"` | DSA |
| `NCRYPT_AES_ALGORITHM` | `L"AES"` | AES |
