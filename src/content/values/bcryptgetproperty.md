---
title: "BCryptGetProperty တန်ဖိုးများ"
api: "BCryptGetProperty"
slug_ref: "bcryptgetproperty"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## pszProperty — property နာမည် စာသားများ

| တန်ဖိုးနာမည် | စာသား တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `BCRYPT_OBJECT_LENGTH` | `L"ObjectLength"` | Object အရွယ် (DWORD) |
| `BCRYPT_ALGORITHM_NAME` | `L"AlgorithmName"` | Algorithm နာမည် |
| `BCRYPT_PROVIDER_HANDLE` | `L"ProviderHandle"` | Provider handle |
| `BCRYPT_CHAINING_MODE` | `L"ChainingMode"` | Block cipher mode |
| `BCRYPT_CHAIN_MODE_CBC` | `L"ChainingModeCBC"` | CBC mode |
| `BCRYPT_CHAIN_MODE_ECB` | `L"ChainingModeECB"` | ECB mode |
| `BCRYPT_CHAIN_MODE_CFB` | `L"ChainingModeCFB"` | CFB mode |
| `BCRYPT_CHAIN_MODE_CCM` | `L"ChainingModeCCM"` | CCM mode |
| `BCRYPT_CHAIN_MODE_GCM` | `L"ChainingModeGCM"` | GCM mode |
| `BCRYPT_BLOCK_LENGTH` | `L"BlockLength"` | Block အရွယ် |
| `BCRYPT_KEY_LENGTH` | `L"KeyLength"` | Key အရွယ် |
| `BCRYPT_KEY_STRENGTH` | `L"KeyStrength"` | Key အား |
| `BCRYPT_KEY_LENGTHS` | `L"KeyLengths"` | ရနိုင်တဲ့ key အရွယ်များ |
| `BCRYPT_BLOCK_SIZE_LIST` | `L"BlockSizeList"` | Block အရွယ် စာရင်း |
| `BCRYPT_EFFECTIVE_KEY_LENGTH` | `L"EffectiveKeyLength"` | တကယ့် key အရွယ် |
| `BCRYPT_HASH_LENGTH` | `L"HashLength"` | Hash အရွယ် |
| `BCRYPT_HASH_OID_LIST` | `L"HashOIDList"` | Hash OID စာရင်း |
| `BCRYPT_PADDING_SCHEMES` | `L"PaddingSchemes"` | Padding နည်းများ |
| `BCRYPT_SIGNATURE_LENGTH` | `L"SignatureLength"` | Signature အရွယ် |
| `BCRYPT_HASH_BLOCK_LENGTH` | `L"HashBlockLength"` | Hash block အရွယ် |
| `BCRYPT_AUTH_TAG_LENGTH` | `L"AuthTagLength"` | Auth tag အရွယ် |
| `BCRYPT_PRIMITIVE_TYPE` | `L"PrimitiveType"` | Primitive အမျိုးအစား |
| `BCRYPT_IS_KEYED_HASH` | `L"IsKeyedHash"` | Keyed hash လား |
| `BCRYPT_IS_REUSABLE_HASH` | `L"IsReusableHash"` | ပြန်သုံးလို့ရတဲ့ hash လား |
| `BCRYPT_MESSAGE_BLOCK_LENGTH` | `L"MessageBlockLength"` | Message block အရွယ် |
| `BCRYPT_PUBLIC_KEY_LENGTH` | `L"PublicKeyLength"` | Public key အရွယ် |
| `BCRYPT_PCP_PLATFORM_TYPE` | `L"PCP_PLATFORM_TYPE"` | Platform အမျိုးအစား |
| `BCRYPT_MULTI_OBJECT_LENGTH` | `L"MultiObjectLength"` | Multi-object အရွယ် |

## dwFlags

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
