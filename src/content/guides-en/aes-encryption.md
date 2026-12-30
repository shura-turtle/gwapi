---
title: "AES Encryption (CBC / GCM)"
description: "How to encrypt/decrypt with AES-CBC and AES-GCM using BCrypt — key, IV, nonce, tag, and padding explained, with complete working C code."
---

AES is a way of hiding data with **a single key** and revealing it again with that same key (symmetric encryption). On Windows you do it with [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) / [BCryptDecrypt](/gwapi/en/api/bcryptdecrypt/). This guide includes complete, working code for both CBC and GCM.

## First, understand the words

| Term | What it means |
|---|---|
| Plaintext | The original text — readable data before encryption |
| Ciphertext | The hidden text — unreadable without the key |
| Key | The key. In AES it's 16 bytes (AES-128), 24 bytes (AES-192), or 32 bytes (AES-256). **The one thing that must be kept secret** — whoever gets it can reveal everything |
| IV (Initialization Vector) | A random 16 bytes used in CBC. It makes the ciphertext differ even when the key and text are the same, as long as the IV differs. It doesn't need to be secret, but you must **generate a fresh one for every encryption** and store it alongside the ciphertext |
| Nonce | A random value used in place of an IV in GCM (12 bytes recommended). It means "a number used once" — **never use the same nonce twice with the same key** |
| Tag (Auth Tag) | A 16-byte signature-like value GCM produces. On decrypt, the data is only given back if this matches — even a single character changed in between is detected |
| AAD | Additional Authenticated Data — not encrypted, but protected so that changing it makes the tag mismatch (for example a header or a user ID) |
| Padding | The bytes added to fill the last block when it isn't full, since AES can only work in 16-byte blocks (PKCS#7). Needed in CBC, not needed in GCM |
| Mode | How the blocks are chained together — CBC, GCM, ECB, etc. You choose it with [BCryptSetProperty](/gwapi/en/api/bcryptsetproperty/) |

> **Never use ECB mode.** The default is often ECB. In ECB, identical text produces identical ciphertext, so patterns show through (encrypt an image with ECB and you can still roughly see the picture). Always set CBC or GCM yourself.

## AES-CBC — working code

The steps are — open the algorithm → set CBC mode → build the key with [BCryptGenerateSymmetricKey](/gwapi/en/api/bcryptgeneratesymmetrickey/) → [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) (with the padding flag). Note that the IV is generated randomly with [BCryptGenRandom](/gwapi/en/api/bcryptgenrandom/).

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

- **The API overwrites the IV buffer in place** — so you pass a copy (`ivWork`) and keep the original IV stored. Otherwise the IV will be ruined by the time you decrypt.
- Only with the `BCRYPT_BLOCK_PADDING` flag does an unfilled last block work. The ciphertext can be up to 16 bytes larger than the plaintext.
- CBC only gives you **secrecy** — you can't tell whether the data was tampered with in between. Decrypting tampered ciphertext gives you garbage text, and may not even produce an error (if the padding happens to line up).

## AES-GCM — working code

GCM gives you secrecy and **a guarantee that nothing was tampered with** at the same time (authenticated encryption). A nonce instead of an IV, plus one extra tag. In place of the padding info, you pass a `BCRYPT_AUTHENTICATED_CIPHER_MODE_INFO` struct.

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

- You must call `BCRYPT_INIT_AUTH_MODE_INFO(info)` first — it fills in the struct's size/version fields. Forget it and you get an error.
- GCM needs no padding — the ciphertext size is exactly the plaintext size. Don't pass the `BCRYPT_BLOCK_PADDING` flag.
- The tag must be stored alongside the ciphertext. If the tag doesn't match on decrypt, you get `STATUS_AUTH_TAG_MISMATCH` (0xC000A002) and no plaintext — and that's a good thing.
- **Reusing a nonce completely breaks GCM** — if you encrypt twice with the same key + same nonce, an attacker can recompute the key stream and even forge the tag. Generate the nonce randomly, or increment it with a counter.

## CBC vs GCM — which to choose

| | AES-CBC | AES-GCM |
|---|---|---|
| Secrecy | Yes | Yes |
| Can you tell if it was tampered with | **No** — you have to add a separate HMAC | **Yes** — the tag checks it |
| What to store alongside | IV (16 bytes) | Nonce (12 bytes) + tag (16 bytes) |
| Padding | Needed (ciphertext is larger) | Not needed (same size) |
| Biggest danger | Padding oracle attacks, reusing an IV | Reusing a nonce (one mistake breaks everything) |
| When to use it | Only when you have to work with old systems | **For new code, choose this** |

> **Recommendation:** for new code, use AES-256-GCM. If you have to use CBC, add HMAC-SHA256 separately in an encrypt-then-MAC pattern, and check the HMAC before decrypting.

## The storage format

Everything except the key can be stored alongside the ciphertext. The usual format is —

```
GCM:  nonce (12) | tag (16) | ciphertext
CBC:  IV (16)    | ciphertext
With a password:  salt (16) | nonce (12) | tag (16) | ciphertext
```

If you want to derive a key from a password, don't use the password directly as the key — derive it with [BCryptDeriveKeyPBKDF2](/gwapi/en/api/bcryptderivekeypbkdf2/), using a salt and many iterations. Store the salt alongside it too, as above.

## Common mistakes

- **Writing the key straight into the code** — anyone who gets the program file will find the key with strings. Derive the key from a user password, or protect it in storage with NCrypt/DPAPI.
- **Leaving the IV/nonce as zero (0) / always using the same one** — identical text gives identical ciphertext and patterns show through. With GCM it breaks completely.
- **Going with the default ECB because you didn't set a mode** — as said above.
- **Passing the IV buffer without copying it** — the API overwrites it, so the original IV for decrypting is lost (CBC).
- **Not storing the tag / not checking it** — the tag is GCM's whole point. If you ignore the decrypt error and use the plaintext anyway, it means nothing.
- **Hashing a password once and using it as the key** — brute-force becomes far too fast. Use PBKDF2 with many iterations.
- **Not checking the return value** — BCrypt returns an NTSTATUS; always check with `BCRYPT_SUCCESS(st)`. It is not `GetLastError()`.
- **Leaving the key sitting in memory** — when you're done, wipe it with `SecureZeroMemory` and close the key handle with [BCryptDestroyKey](/gwapi/en/api/bcryptdestroykey/).

## Read next

[BCryptOpenAlgorithmProvider](/gwapi/en/api/bcryptopenalgorithmprovider/) → [BCryptSetProperty](/gwapi/en/api/bcryptsetproperty/) → [BCryptGenerateSymmetricKey](/gwapi/en/api/bcryptgeneratesymmetrickey/) → [BCryptEncrypt](/gwapi/en/api/bcryptencrypt/) / [BCryptDecrypt](/gwapi/en/api/bcryptdecrypt/) → [BCryptGenRandom](/gwapi/en/api/bcryptgenrandom/) → [BCryptDeriveKeyPBKDF2](/gwapi/en/api/bcryptderivekeypbkdf2/)
