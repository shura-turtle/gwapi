---
title: "BCryptGetProperty Values"
api: "BCryptGetProperty"
slug_ref: "bcryptgetproperty"
---

All the values used on this page are collected here — no need to look elsewhere.

## pszProperty — property name strings

| Name | Value | Meaning |
|---|---|---|
| `BCRYPT_OBJECT_LENGTH` | `L"ObjectLength"` | Object size (DWORD) |
| `BCRYPT_ALGORITHM_NAME` | `L"AlgorithmName"` | Algorithm name |
| `BCRYPT_PROVIDER_HANDLE` | `L"ProviderHandle"` | Provider handle |
| `BCRYPT_CHAINING_MODE` | `L"ChainingMode"` | Block cipher mode |
| `BCRYPT_CHAIN_MODE_CBC` | `L"ChainingModeCBC"` | CBC mode |
| `BCRYPT_CHAIN_MODE_ECB` | `L"ChainingModeECB"` | ECB mode |
| `BCRYPT_CHAIN_MODE_CFB` | `L"ChainingModeCFB"` | CFB mode |
| `BCRYPT_CHAIN_MODE_CCM` | `L"ChainingModeCCM"` | CCM mode |
| `BCRYPT_CHAIN_MODE_GCM` | `L"ChainingModeGCM"` | GCM mode |
| `BCRYPT_BLOCK_LENGTH` | `L"BlockLength"` | Block size |
| `BCRYPT_KEY_LENGTH` | `L"KeyLength"` | Key size |
| `BCRYPT_KEY_STRENGTH` | `L"KeyStrength"` | Key strength |
| `BCRYPT_KEY_LENGTHS` | `L"KeyLengths"` | Available key sizes |
| `BCRYPT_BLOCK_SIZE_LIST` | `L"BlockSizeList"` | List of block sizes |
| `BCRYPT_EFFECTIVE_KEY_LENGTH` | `L"EffectiveKeyLength"` | Effective key size |
| `BCRYPT_HASH_LENGTH` | `L"HashLength"` | Hash size |
| `BCRYPT_HASH_OID_LIST` | `L"HashOIDList"` | List of hash OIDs |
| `BCRYPT_PADDING_SCHEMES` | `L"PaddingSchemes"` | Padding schemes |
| `BCRYPT_SIGNATURE_LENGTH` | `L"SignatureLength"` | Signature size |
| `BCRYPT_HASH_BLOCK_LENGTH` | `L"HashBlockLength"` | Hash block size |
| `BCRYPT_AUTH_TAG_LENGTH` | `L"AuthTagLength"` | Auth tag size |
| `BCRYPT_PRIMITIVE_TYPE` | `L"PrimitiveType"` | Primitive type |
| `BCRYPT_IS_KEYED_HASH` | `L"IsKeyedHash"` | Whether it is a keyed hash |
| `BCRYPT_IS_REUSABLE_HASH` | `L"IsReusableHash"` | Whether it is a reusable hash |
| `BCRYPT_MESSAGE_BLOCK_LENGTH` | `L"MessageBlockLength"` | Message block size |
| `BCRYPT_PUBLIC_KEY_LENGTH` | `L"PublicKeyLength"` | Public key size |
| `BCRYPT_PCP_PLATFORM_TYPE` | `L"PCP_PLATFORM_TYPE"` | Platform type |
| `BCRYPT_MULTI_OBJECT_LENGTH` | `L"MultiObjectLength"` | Multi-object size |

## dwFlags

| Name | Hex | Meaning |
|---|---|---|
| `BCRYPT_ALG_HANDLE_HMAC_FLAG` | `0x00000008` | Use as HMAC (when opening a hash algorithm) |
| `BCRYPT_HASH_REUSABLE_FLAG` | `0x00000020` | The hash object can be reused |
| `BCRYPT_PROV_DISPATCH` | `0x00000001` | Provider dispatch |
| `BCRYPT_BLOCK_PADDING` | `0x00000001` | Add block padding (encrypt/decrypt) |
| `BCRYPT_PAD_NONE` | `0x00000001` | Do not add padding |
| `BCRYPT_PAD_PKCS1` | `0x00000002` | PKCS#1 padding |
| `BCRYPT_PAD_OAEP` | `0x00000004` | OAEP padding |
| `BCRYPT_PAD_PSS` | `0x00000008` | PSS padding (signature) |
| `BCRYPT_USE_SYSTEM_PREFERRED_RNG` | `0x00000002` | Use the system RNG (BCryptGenRandom) |
| `BCRYPT_RNG_USE_ENTROPY_IN_BUFFER` | `0x00000001` | Use the entropy in the buffer |
