---
name: BCryptDeriveKeyPBKDF2
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 7+
summary: "Derives a key from a password + salt using PBKDF2. Instead of using the password directly as a key, it hashes it many times over to make it deliberately slow."
why_use: "When encrypting data with a user password, or storing passwords. A different salt gives a different key even for the same password, and more iterations slow down brute-force."
related: ["BCryptKeyDerivation", "BCryptOpenAlgorithmProvider", "BCryptGenRandom", "BCryptEncrypt"]
pitfalls:
  - "hPrf must be opened with BCRYPT_ALG_HANDLE_HMAC_FLAG — without it, it errors."
  - "Generate the salt randomly per user and store it (at least 16 bytes, generated with BCryptGenRandom). The salt is not secret, but never reuse the same salt."
  - "Too few iterations is insecure. For SHA-256 the current recommendation is around 600,000 (OWASP) — tune per machine, but don't go below 100,000."
  - "The password bytes' encoding must be consistent — decide UTF-8 or UTF-16 and always use that, otherwise the key differs."
  - "Don't store the password itself — store only the derived key (or its hash)."
keywords: ["bcrypt", "pbkdf2", "key from password", "salt", "iteration", "derive key"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDeriveKeyPBKDF2(
  BCRYPT_ALG_HANDLE hPrf,
  PUCHAR            pbPassword,
  ULONG             cbPassword,
  PUCHAR            pbSalt,
  ULONG             cbSalt,
  ULONGLONG         cIterations,
  PUCHAR            pbDerivedKey,
  ULONG             cbDerivedKey,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hPrf | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Hash algorithm handle — `BCRYPT_SHA256_ALGORITHM` opened with `BCRYPT_ALG_HANDLE_HMAC_FLAG` |
| pbPassword | <span class="sal sal-in">[in]</span> | PUCHAR | Password bytes |
| cbPassword | <span class="sal sal-in">[in]</span> | ULONG | Password size (bytes) |
| pbSalt | <span class="sal sal-in">[in]</span> | PUCHAR | Salt bytes (random, different per user) |
| cbSalt | <span class="sal sal-in">[in]</span> | ULONG | Salt size — at least 16 bytes recommended |
| cIterations | <span class="sal sal-in">[in]</span> | ULONGLONG | Number of times to repeatedly hash |
| pbDerivedKey | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer for the derived key |
| cbDerivedKey | <span class="sal sal-in">[in]</span> | ULONG | Desired key size (32 for AES-256) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptderivekeypbkdf2/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hPrf`** — handle of an HMAC hash algorithm. Obtained from: BCryptOpenAlgorithmProvider (with the HMAC flag).
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/RSA/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `ULONGLONG` | 64-bit unsigned integer |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Salt` | Random bytes mixed in when deriving a key from a password. Must differ per user, but need not be secret |
| `Hash` | Data converted to a fixed-size fingerprint-like value (32 bytes for SHA-256). A small change in the data completely changes the hash |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, it errors |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key derived |
| 0xC000000D STATUS_INVALID_PARAMETER | Missing HMAC flag, iteration count 0, or NULL buffer |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hPrf = NULL;
    BYTE salt[16];
    BYTE key[32];                 /* AES-256 key */
    const char *password = "correct horse battery staple";
    NTSTATUS st;

    /* generate the salt randomly — in real use, store it */
    BCryptGenRandom(NULL, salt, sizeof(salt),
                    BCRYPT_USE_SYSTEM_PREFERRED_RNG);

    /* PBKDF2 only works with the HMAC flag */
    BCryptOpenAlgorithmProvider(&hPrf, BCRYPT_SHA256_ALGORITHM, NULL,
                                BCRYPT_ALG_HANDLE_HMAC_FLAG);

    st = BCryptDeriveKeyPBKDF2(hPrf,
             (PUCHAR)password, (ULONG)strlen(password),
             salt, sizeof(salt),
             600000,              /* iterations — more = slower = safer */
             key, sizeof(key), 0);
    printf("derive st=0x%08lx key[0]=%02x\n", st, key[0]);

    SecureZeroMemory(key, sizeof(key));
    BCryptCloseAlgorithmProvider(hPrf, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
