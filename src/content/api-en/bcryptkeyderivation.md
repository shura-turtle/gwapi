---
name: BCryptKeyDerivation
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 8+
summary: "Derives a new key from an existing secret/password using some KDF (key derivation function). PBKDF2, SP800-108, and HKDF (Windows 10 1803+) all go through this path."
why_use: "BCryptDeriveKeyPBKDF2 is PBKDF2-only. This API calls various KDFs generically via a parameter buffer list — needed for modern KDFs like HKDF."
related: ["BCryptDeriveKeyPBKDF2", "BCryptGenerateSymmetricKey", "BCryptSetProperty"]
pitfalls:
  - "It is two steps — first open the KDF algorithm (e.g. BCRYPT_PBKDF2_ALGORITHM) and load the secret as a key handle with BCryptGenerateSymmetricKey, then call this API. You cannot pass the secret directly."
  - "For PBKDF2, KDF_HASH_ALGORITHM is mandatory. Without KDF_ITERATION_COUNT the default is only 10,000 — far too low; set it yourself."
  - "The KDF_ITERATION_COUNT buffer must be a ULONGLONG (8 bytes) — passing a DWORD errors."
  - "HKDF (BCRYPT_HKDF_ALGORITHM L\"HKDF\") is available only from Windows 10 version 1803 (RS4). Hash/salt must be preset with BCryptSetProperty (BCRYPT_HKDF_HASH_ALGORITHM / BCRYPT_HKDF_SALT_AND_FINALIZE)."
  - "For passwords only, BCryptDeriveKeyPBKDF2 is simpler. Use this only when you need various KDFs."
keywords: ["bcrypt", "key derivation", "kdf", "hkdf", "pbkdf2", "sp800-108"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptKeyDerivation(
  BCRYPT_KEY_HANDLE  hKey,
  BCryptBufferDesc  *pParameterList,
  PUCHAR             pbDerivedKey,
  ULONG              cbDerivedKey,
  ULONG             *pcbResult,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Key handle built with the KDF algorithm (the secret is inside it) |
| pParameterList | <span class="sal sal-in">[in]</span> | BCryptBufferDesc* | KDF parameter list (salt, iteration, hash name, etc.) |
| pbDerivedKey | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer for the derived key |
| cbDerivedKey | <span class="sal sal-in">[in]</span> | ULONG | Desired key size (bytes) |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Actual key size obtained (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

### KDF algorithms and parameters

| Algorithm constant | Value | Required parameters |
|---|---|---|
| `BCRYPT_PBKDF2_ALGORITHM` | L"PBKDF2" | `KDF_HASH_ALGORITHM` (mandatory), `KDF_SALT`, `KDF_ITERATION_COUNT` (ULONGLONG) |
| `BCRYPT_SP800108_CTR_HMAC_ALGORITHM` | L"SP800_108_CTR_HMAC" | `KDF_HASH_ALGORITHM`, `KDF_LABEL`, `KDF_CONTEXT` |
| `BCRYPT_SP80056A_CONCAT_ALGORITHM` | L"SP800_56A_CONCAT" | `KDF_HASH_ALGORITHM`, `KDF_ALGORITHMID`, `KDF_PARTYUINFO`, `KDF_PARTYVINFO` |
| `BCRYPT_HKDF_ALGORITHM` | L"HKDF" | Preset hash+salt via SetProperty, `KDF_HKDF_INFO` in parameters |

```c
typedef struct _BCryptBuffer {
    ULONG cbBuffer;     // buffer size (bytes)
    ULONG BufferType;   // type such as KDF_SALT
    PVOID pvBuffer;     // where the value is
} BCryptBuffer;

typedef struct _BCryptBufferDesc {
    ULONG         ulVersion;  // BCRYPTBUFFER_VERSION (0)
    ULONG         cBuffers;   // number of parameters
    BCryptBuffer *pBuffers;   // parameter list
} BCryptBufferDesc;
```

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptkeyderivation/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the KDF key holding the secret. Obtained from: BCryptGenerateSymmetricKey (from the KDF algorithm handle). After use, BCryptDestroyKey + free the object buffer.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Salt` | Random bytes mixed in when deriving a key from a password. Must differ per user, but need not be secret |
| `Struct` | A layout bundling related information. Each field has its own meaning |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, it errors |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key obtained — check the size in pcbResult |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer too small |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong parameter (e.g. passing iteration as DWORD), or a required parameter missing |

## Example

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
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    BYTE salt[16] = {0};          /* in real use, generate randomly and store it */
    BYTE derived[32];
    ULONG cbDone = 0;
    ULONGLONG iterations = 600000;
    const char *password = "correct horse battery staple";
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_PBKDF2_ALGORITHM, NULL, 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);

    /* load the secret (password) as a key handle */
    BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
        (PUCHAR)password, (ULONG)strlen(password), 0);

    BCryptBuffer params[3] = {
        { sizeof(BCRYPT_SHA256_ALGORITHM), KDF_HASH_ALGORITHM,
          (PVOID)BCRYPT_SHA256_ALGORITHM },
        { sizeof(salt), KDF_SALT, salt },
        { sizeof(iterations), KDF_ITERATION_COUNT, &iterations },
    };
    BCryptBufferDesc desc = { BCRYPTBUFFER_VERSION, 3, params };

    st = BCryptKeyDerivation(hKey, &desc, derived, sizeof(derived),
                             &cbDone, 0);
    printf("derive st=0x%08lx len=%lu\n", st, cbDone);

    SecureZeroMemory(derived, sizeof(derived));
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
