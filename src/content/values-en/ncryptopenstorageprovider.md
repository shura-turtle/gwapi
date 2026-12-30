---
title: "NCryptOpenStorageProvider values"
api: "NCryptOpenStorageProvider"
slug_ref: "ncryptopenstorageprovider"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — all NCRYPT_* flags

| Name | Hex | Meaning |
|---|---|---|
| `NCRYPT_SILENT_FLAG` | `0x00000040` | Do not show a dialog |
| `NCRYPT_OVERWRITE_KEY_FLAG` | `0x00000080` | Replace the existing key |
| `NCRYPT_MACHINE_KEY_FLAG` | `0x00000020` | Key for the whole machine |
| `NCRYPT_DO_NOT_FINALIZE_FLAG` | `0x00000400` | Do not finalize |
| `NCRYPT_PERSIST_ONLY_FLAG` | `0x40000000` | Only persist |
| `NCRYPT_REGISTER_NOTIFY_FLAG` | `0x00000001` | Register for notification |
| `NCRYPT_UNREGISTER_NOTIFY_FLAG` | `0x00000002` | Unregister notification |
| `NCRYPT_PAD_PKCS1_FLAG` | `0x00000002` | PKCS#1 padding |
| `NCRYPT_PAD_OAEP_FLAG` | `0x00000004` | OAEP padding |
| `NCRYPT_PAD_PSS_FLAG` | `0x00000008` | PSS padding |
| `NCRYPT_NO_PADDING_FLAG` | `0x00000001` | No padding |
| `AT_KEYEXCHANGE` | `0x1 (1)` | Key exchange key |
| `AT_SIGNATURE` | `0x2 (2)` | Signature key |
| `NCRYPT_ALLOW_EXPORT_FLAG` | `0x00000001` | Allow key export |
| `NCRYPT_ALLOW_PLAINTEXT_EXPORT_FLAG` | `0x00000002` | Allow plaintext export |
| `NCRYPT_ALLOW_ARCHIVING_FLAG` | `0x00000004` | Allow archiving |
| `NCRYPT_ALLOW_PLAINTEXT_ARCHIVING_FLAG` | `0x00000008` | Allow plaintext archiving |

## Provider / algorithm names

| Name | Value | Meaning |
|---|---|---|
| `MS_KEY_STORAGE_PROVIDER` | `L"Microsoft Software Key Storage Provider"` | Default software KSP |
| `MS_SMART_CARD_KEY_STORAGE_PROVIDER` | `L"Microsoft Smart Card Key Storage Provider"` | Smart card KSP |
| `MS_PLATFORM_CRYPTO_PROVIDER` | `L"Microsoft Platform Crypto Provider"` | TPM platform provider |
| `NCRYPT_RSA_ALGORITHM` | `L"RSA"` | RSA |
| `NCRYPT_ECDSA_P256_ALGORITHM` | `L"ECDSA_P256"` | ECDSA P-256 |
| `NCRYPT_ECDH_P256_ALGORITHM` | `L"ECDH_P256"` | ECDH P-256 |
| `NCRYPT_DH_ALGORITHM` | `L"DH"` | Diffie-Hellman |
| `NCRYPT_DSA_ALGORITHM` | `L"DSA"` | DSA |
| `NCRYPT_AES_ALGORITHM` | `L"AES"` | AES |
