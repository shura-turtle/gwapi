---
title: "BCryptImportKeyPair တန်ဖိုးများ"
api: "BCryptImportKeyPair"
slug_ref: "bcryptimportkeypair"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## pszBlobType — key blob အမျိုးအစား

| တန်ဖိုးနာမည် | တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `BCRYPT_OPAQUE_KEY_BLOB` | `L"OpaqueKeyBlob"` | Opaque key blob |
| `BCRYPT_KEY_DATA_BLOB` | `L"KeyDataBlob"` | Key data blob |
| `BCRYPT_RSAPUBLIC_BLOB` | `L"RSAPUBLICBLOB"` | RSA public key |
| `BCRYPT_RSAPRIVATE_BLOB` | `L"RSAPRIVATEBLOB"` | RSA private key |
| `BCRYPT_RSAFULLPRIVATE_BLOB` | `L"RSAFULLPRIVATEBLOB"` | RSA private key အပြည့်အစုံ |
| `BCRYPT_ECCPUBLIC_BLOB` | `L"ECCPUBLICBLOB"` | ECC public key |
| `BCRYPT_ECCPRIVATE_BLOB` | `L"ECCPRIVATEBLOB"` | ECC private key |
| `BCRYPT_DH_PUBLIC_BLOB` | `L"DHPUBLICBLOB"` | DH public key |
| `BCRYPT_DH_PRIVATE_BLOB` | `L"DHPRIVATEBLOB"` | DH private key |
| `BCRYPT_DSA_PUBLIC_BLOB` | `L"DSAPUBLICBLOB"` | DSA public key |
| `BCRYPT_DSA_PRIVATE_BLOB` | `L"DSAPRIVATEBLOB"` | DSA private key |
| `BCRYPT_KEY_DATA_BLOB_MAGIC` | `0x4D42444B` | Key data blob magic ('KDBM') |
| `BCRYPT_RSAPUBLIC_MAGIC` | `0x31415352` | RSA public magic ('RSA1') |
| `BCRYPT_RSAPRIVATE_MAGIC` | `0x32415352` | RSA private magic ('RSA2') |
| `BCRYPT_RSAFULLPRIVATE_MAGIC` | `0x33415352` | RSA full private magic ('RSA3') |
| `BCRYPT_ECDH_PUBLIC_P256_MAGIC` | `0x314B4345` | ECDH P256 public ('ECK1') |
| `BCRYPT_ECDH_PRIVATE_P256_MAGIC` | `0x324B4345` | ECDH P256 private ('ECK2') |
| `BCRYPT_ECDSA_PUBLIC_P256_MAGIC` | `0x31534345` | ECDSA P256 public ('ECS1') |
| `BCRYPT_ECDSA_PRIVATE_P256_MAGIC` | `0x32534345` | ECDSA P256 private ('ECS2') |
