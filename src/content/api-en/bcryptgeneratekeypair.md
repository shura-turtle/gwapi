---
name: BCryptGenerateKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "The starting API for creating a new asymmetric key pair (public + private), such as RSA / ECDSA. It only builds the shell — the key becomes real only after BCryptFinalizeKeyPair."
why_use: "When you need a key pair to sign with your own private key, or to decrypt what others encrypted. For a symmetric key (AES), use BCryptGenerateSymmetricKey instead."
related: ["BCryptFinalizeKeyPair", "BCryptOpenAlgorithmProvider", "BCryptSignHash", "BCryptExportKey", "BCryptDestroyKey"]
pitfalls:
  - "Calling this alone does not give you a key yet — you cannot sign/encrypt/export until BCryptFinalizeKeyPair."
  - "dwLength is in bits, not bytes. For RSA use at least 2048 (1024 is no longer secure today). For ECDSA it is 256/384/521 depending on the curve."
  - "To change a property (e.g. the ECC curve name), set it with BCryptSetProperty before finalizing. After finalizing it cannot be changed."
  - "The key exists only in memory and disappears when the program exits. To store it, export a blob with BCryptExportKey, or use NCryptCreatePersistedKey."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(st)."
keywords: ["bcrypt", "rsa key pair", "ecdsa", "create key pair", "public key", "private key", "asymmetric"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenerateKeyPair(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE *phKey,
  ULONG              dwLength,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Algorithm handle — opened with e.g. `BCRYPT_RSA_ALGORITHM` (L"RSA") for RSA, `BCRYPT_ECDSA_P256_ALGORITHM` (L"ECDSA_P256") for ECDSA |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | The resulting key handle is placed here (OUT) |
| dwLength | <span class="sal sal-in">[in]</span> | ULONG | Key size in **bits** — RSA 2048/3072/4096, 256 for ECDSA P-256 |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

### Algorithm IDs (passed to BCryptOpenAlgorithmProvider)

| Constant | Value | Use |
|---|---|---|
| `BCRYPT_RSA_ALGORITHM` | L"RSA" | RSA sign + encrypt (most common) |
| `BCRYPT_ECDSA_P256_ALGORITHM` | L"ECDSA_P256" | ECDSA signature, curve P-256 (256-bit) |
| `BCRYPT_ECDSA_P384_ALGORITHM` | L"ECDSA_P384" | ECDSA P-384 |
| `BCRYPT_ECDSA_P521_ALGORITHM` | L"ECDSA_P521" | ECDSA P-521 |
| `BCRYPT_ECDH_P256_ALGORITHM` | L"ECDH_P256" | ECDH key exchange (secret agreement) |
| `BCRYPT_DSA_ALGORITHM` | L"DSA" | DSA signature (old; don't use for new work) |
| `BCRYPT_DH_ALGORITHM` | L"DH" | Diffie-Hellman key exchange |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptgeneratekeypair/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of the algorithm. Obtained from: BCryptOpenAlgorithmProvider.
- **`phKey`** — handle of the key pair (OUT). Usable only after finalizing; close it with BCryptDestroyKey.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/RSA/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Hash` | Data converted to a fixed-size fingerprint-like value (32 bytes for SHA-256). A small change in the data completely changes the hash |
| `Signature` | A hash signed with a private key — verifiable with the public key, cannot be forged |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success (finalize still required) |
| 0xC000000D STATUS_INVALID_PARAMETER | dwLength is not a size the algorithm accepts, or wrong handle |
| 0xC00000BB STATUS_NOT_SUPPORTED | That algorithm cannot create a key pair (e.g. passing AES) |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* start creating an RSA 2048-bit key pair */
    st = BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("gen fail 0x%08lx\n", st); return 1; }

    /* the key becomes real at this step */
    st = BCryptFinalizeKeyPair(hKey, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("finalize fail\n"); return 1; }
    printf("RSA-2048 key pair ready\n");

    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
