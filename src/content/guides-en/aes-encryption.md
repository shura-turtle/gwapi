---
title: "AES Encryption (CBC / GCM)"
description: "AES-CBC and AES-GCM with BCrypt: key, IV, nonce, tag, padding, working C code."
---

AES = one key encrypts and decrypts (symmetric). Windows: [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) / [BCryptDecrypt](/gwapi/en/api/bcryptdecrypt/). Complete CBC + GCM code below.

| Term | Meaning |
|---|---|
| Plaintext | Original readable data |
| Ciphertext | Encrypted, unreadable without key |
| Key | 16 B (AES-128), 24 B (192), 32 B (256). **Keep secret** — holder reads everything |
| IV | Random 16 B for CBC; same key+text still differs. Not secret, but **fresh per encryption**, stored with ciphertext |
| Nonce | GCM's IV equivalent, 12 B recommended. **Never reuse with same key** |
| Tag | GCM's 16 B auth value; decrypt only succeeds if it matches |
| AAD | Not encrypted, but tag-protected (e.g. header, user ID) |
| Padding | Fill for last 16 B block (PKCS#7). CBC yes, GCM no |
| Mode | Block chaining: CBC, GCM, ECB. Set via [BCryptSetProperty](/gwapi/en/api/bcryptsetproperty/) |

> **Never ECB** (often the default): identical text → identical ciphertext, patterns show. Always set CBC or GCM.

## AES-CBC

Open algorithm → set CBC → key via [BCryptGenerateSymmetricKey](/gwapi/en/api/bcryptgeneratesymmetrickey/) → [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) with padding flag. IV random via [BCryptGenRandom](/gwapi/en/api/bcryptgenrandom/).

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE key[32];                 /* AES-256 key — in real life, keep it secret */
    BYTE iv[16];                  /* IV — generate randomly, store with the ciphertext */
    BYTE ivWork[16];
    const char *msg = "hello gwapi, this is secret";
    DWORD cbObj = 0, cbData = 0, cbCipher = 0, cbDone = 0, cbPlain = 0;
    PUCHAR pbObj = NULL, pbCipher = NULL, pbPlain = NULL;
    NTSTATUS st;

    /* generate the key and IV randomly (don't make them up yourself) */
    BCryptGenRandom(NULL, key, sizeof(key), BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    BCryptGenRandom(NULL, iv, sizeof(iv), BCRYPT_USE_SYSTEM_PREFERRED_RNG);

    /* 1) open AES + set CBC mode (before building the key) */
    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_CBC, sizeof(BCRYPT_CHAIN_MODE_CBC), 0);

    /* 2) ask for the key object buffer size, then build the key */
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);
    st = BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
                                    key, sizeof(key), 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* 3) encrypt — pass a copy of the IV (the API overwrites it) */
    memcpy(ivWork, iv, sizeof(iv));
    BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
                  ivWork, sizeof(ivWork), NULL, 0, &cbCipher,
                  BCRYPT_BLOCK_PADDING);
    pbCipher = (PUCHAR)malloc(cbCipher);
    memcpy(ivWork, iv, sizeof(iv));
    st = BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
                       ivWork, sizeof(ivWork), pbCipher, cbCipher,
                       &cbDone, BCRYPT_BLOCK_PADDING);
    printf("cipher %lu bytes (plain %zu + padding)\n", cbDone, strlen(msg));

    /* 4) decrypt — only the original IV can reveal it again */
    memcpy(ivWork, iv, sizeof(iv));
    BCryptDecrypt(hKey, pbCipher, cbDone, NULL,
                  ivWork, sizeof(ivWork), NULL, 0, &cbPlain,
                  BCRYPT_BLOCK_PADDING);
    pbPlain = (PUCHAR)malloc(cbPlain + 1);
    memcpy(ivWork, iv, sizeof(iv));
    st = BCryptDecrypt(hKey, pbCipher, cbDone, NULL,
                       ivWork, sizeof(ivWork), pbPlain, cbPlain,
                       &cbDone, BCRYPT_BLOCK_PADDING);
    if (BCRYPT_SUCCESS(st)) {
        pbPlain[cbDone] = 0;
        printf("plain: %s\n", pbPlain);
    }

    free(pbPlain); free(pbCipher);
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```

- **API overwrites the IV buffer** — pass a copy (`ivWork`), keep the original for decrypt.
- `BCRYPT_BLOCK_PADDING` required for partial last block; ciphertext up to 16 B larger.
- CBC = secrecy only, no tamper detection. Tampered input decrypts to garbage, maybe without error.

## AES-GCM

Secrecy + tamper detection (authenticated encryption). Nonce instead of IV, plus tag, via `BCRYPT_AUTHENTICATED_CIPHER_MODE_INFO`.

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE key[32];                 /* AES-256 key */
    BYTE nonce[12];               /* GCM nonce — 12 bytes recommended, use once */
    BYTE tag[16];                 /* auth tag — store with the ciphertext */
    const char *msg = "hello gwapi, this is secret";
    const char *aad = "header-v1";  /* data you want protected without encrypting it */
    DWORD cbObj = 0, cbData = 0, cbDone = 0;
    PUCHAR pbObj = NULL, pbCipher = NULL, pbPlain = NULL;
    ULONG cbMsg = (ULONG)strlen(msg);
    BCRYPT_AUTHENTICATED_CIPHER_MODE_INFO info;
    NTSTATUS st;

    BCryptGenRandom(NULL, key, sizeof(key), BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    BCryptGenRandom(NULL, nonce, sizeof(nonce),
                    BCRYPT_USE_SYSTEM_PREFERRED_RNG);

    /* 1) open AES + set GCM mode */
    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_GCM, sizeof(BCRYPT_CHAIN_MODE_GCM), 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);
    BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
                               key, sizeof(key), 0);

    /* 2) encrypt — GCM needs no padding, ciphertext = plaintext size */
    pbCipher = (PUCHAR)malloc(cbMsg);
    BCRYPT_INIT_AUTH_MODE_INFO(info);
    info.pbNonce = nonce;  info.cbNonce = sizeof(nonce);
    info.pbTag = tag;      info.cbTag = sizeof(tag);
    info.pbAuthData = (PUCHAR)aad;
    info.cbAuthData = (ULONG)strlen(aad);
    st = BCryptEncrypt(hKey, (PUCHAR)msg, cbMsg, &info,
                       NULL, 0, pbCipher, cbMsg, &cbDone, 0);
    printf("encrypt st=0x%08lx cipher %lu bytes\n", st, cbDone);

    /* 3) decrypt — nonce/tag/AAD must match exactly */
    pbPlain = (PUCHAR)malloc(cbMsg + 1);
    BCRYPT_INIT_AUTH_MODE_INFO(info);
    info.pbNonce = nonce;  info.cbNonce = sizeof(nonce);
    info.pbTag = tag;      info.cbTag = sizeof(tag);
    info.pbAuthData = (PUCHAR)aad;
    info.cbAuthData = (ULONG)strlen(aad);
    st = BCryptDecrypt(hKey, pbCipher, cbMsg, &info,
                       NULL, 0, pbPlain, cbMsg, &cbDone, 0);
    if (BCRYPT_SUCCESS(st)) {
        pbPlain[cbDone] = 0;
        printf("plain: %s\n", pbPlain);
    } else {
        /* if the tag doesn't match, 0xC000A002 STATUS_AUTH_TAG_MISMATCH —
           meaning the data was tampered with / the key is wrong */
        printf("decrypt fail 0x%08lx\n", st);
    }

    free(pbPlain); free(pbCipher);
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```

- Call `BCRYPT_INIT_AUTH_MODE_INFO(info)` first (size/version fields) or error.
- No padding; ciphertext = plaintext size. No `BCRYPT_BLOCK_PADDING`.
- Store tag with ciphertext. Mismatch → `STATUS_AUTH_TAG_MISMATCH` (0xC000A002), no plaintext. Good.
- **Nonce reuse breaks GCM completely**: same key+nonce twice lets attacker recover keystream and forge tags. Random nonce or counter.

## CBC vs GCM

| | AES-CBC | AES-GCM |
|---|---|---|
| Secrecy | Yes | Yes |
| Tamper detection | **No** — add separate HMAC | **Yes** — tag |
| Store alongside | IV (16 B) | Nonce (12 B) + tag (16 B) |
| Padding | Needed, larger | Not needed, same size |
| Biggest danger | Padding oracle, IV reuse | Nonce reuse |
| Use when | Old-system compatibility only | **New code: this** |

> New code: AES-256-GCM. If CBC required: encrypt-then-MAC with HMAC-SHA256, verify HMAC before decrypting.

## Storage format

Everything except the key stores with the ciphertext:

```
GCM:  nonce (12) | tag (16) | ciphertext
CBC:  IV (16)    | ciphertext
With a password:  salt (16) | nonce (12) | tag (16) | ciphertext
```

Password → key: never use password directly. [BCryptDeriveKeyPBKDF2](/gwapi/en/api/bcryptderivekeypbkdf2/) with salt + many iterations; store salt too.

## Common mistakes

- **Key hardcoded** — found with strings. Derive from password, or protect with NCrypt/DPAPI.
- **IV/nonce zero or fixed** — identical text → identical ciphertext; GCM breaks.
- **Default ECB** from not setting a mode.
- **IV buffer not copied** — API overwrites it, decrypt IV lost (CBC).
- **Tag not stored/checked**, or ignoring decrypt error and using plaintext.
- **Password hashed once as key** — brute-force too fast. PBKDF2, many iterations.
- **Return unchecked** — NTSTATUS, check `BCRYPT_SUCCESS(st)`, not `GetLastError()`.
- **Key left in memory** — `SecureZeroMemory` + [BCryptDestroyKey](/gwapi/en/api/bcryptdestroykey/) when done.

## Read next

[BCryptOpenAlgorithmProvider](/gwapi/en/api/bcryptopenalgorithmprovider/) → [BCryptSetProperty](/gwapi/en/api/bcryptsetproperty/) → [BCryptGenerateSymmetricKey](/gwapi/en/api/bcryptgeneratesymmetrickey/) → [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) / [BCryptDecrypt](/gwapi/en/api/bcryptdecrypt/) → [BCryptGenRandom](/gwapi/en/api/bcryptgenrandom/) → [BCryptDeriveKeyPBKDF2](/gwapi/en/api/bcryptderivekeypbkdf2/)
