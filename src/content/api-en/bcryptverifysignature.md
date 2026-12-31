---
name: BCryptVerifySignature
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Checks whether a signature is valid using the public key. If hash + signature + public key all match it succeeds; if anything was altered it returns STATUS_INVALID_SIGNATURE."
why_use: "To check whether data / a file / an update from someone else really came from the producer, or was altered in between. No private key needed — only the public key."
related: ["BCryptSignHash", "BCryptImportKeyPair", "BCryptHash"]
pitfalls:
  - "STATUS_INVALID_SIGNATURE (0xC000A000) is the normal answer for 'signature invalid', not a program error. Distinguish it from other errors."
  - "The padding (PKCS1/PSS) and hash algorithm must exactly match those used when signing. For PSS, cbSalt must match too."
  - "You must recompute the hash yourself — verifying against a hash supplied by the sender is meaningless. Hash the received data, then verify."
  - "The public key must come from a trusted source. Verifying with a public key supplied by the attacker means their signature will always be valid."
keywords: ["bcrypt", "verify signature", "rsa pss", "ecdsa"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptVerifySignature(
  BCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PUCHAR            pbHash,
  ULONG             cbHash,
  PUCHAR            pbSignature,
  ULONG             cbSignature,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Key handle containing the public key (containing the private key also works) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | Same as when signing — PKCS1/PSS struct, `NULL` for ECDSA |
| pbHash | <span class="sal sal-in">[in]</span> | PUCHAR | Hash you recomputed yourself |
| cbHash | <span class="sal sal-in">[in]</span> | ULONG | Hash size (32 for SHA-256) |
| pbSignature | <span class="sal sal-in">[in]</span> | PUCHAR | Signature to check |
| cbSignature | <span class="sal sal-in">[in]</span> | ULONG | Signature size |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_PAD_PKCS1` (0x2) / `BCRYPT_PAD_PSS` (0x8) / `0` for ECDSA |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptverifysignature/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the public key. Obtained from: BCryptImportKeyPair (from a public blob given by someone else) or your own key pair.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `VOID*` | Generic address accepting any struct type — given this way because the struct differs per algorithm |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Hash` | Data converted to a fixed-size fingerprint-like value (32 bytes for SHA-256). A small change in the data completely changes the hash |
| `Signature` | A hash signed with a private key — verifiable with the public key, cannot be forged |
| `Padding` | Bytes added to fill a block / get the format right. Used in RSA sign/encrypt and AES-CBC alike |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it. For this API, what matters is distinguishing success (signature valid) from STATUS_INVALID_SIGNATURE (signature invalid).

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Signature valid — data was not altered |
| 0xC000A000 STATUS_INVALID_SIGNATURE | Signature invalid — data was altered, or the key doesn't match |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong hash/signature size, or padding mismatch |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL, hHashAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE hash[32];
    const char *msg = "hello gwapi";
    ULONG cbSig = 0, cbDone = 0;
    PUCHAR pbSig = NULL;
    BCRYPT_PKCS1_PADDING_INFO pkcs1 = { BCRYPT_SHA256_ALGORITHM };
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);
    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    BCryptSignHash(hKey, &pkcs1, hash, sizeof(hash),
                   NULL, 0, &cbSig, BCRYPT_PAD_PKCS1);
    pbSig = (PUCHAR)malloc(cbSig);
    BCryptSignHash(hKey, &pkcs1, hash, sizeof(hash),
                   pbSig, cbSig, &cbDone, BCRYPT_PAD_PKCS1);

    /* in real use, this would be a handle holding only the public key */
    st = BCryptVerifySignature(hKey, &pkcs1, hash, sizeof(hash),
                               pbSig, cbDone, BCRYPT_PAD_PKCS1);
    printf(st == 0 ? "signature OK\n" : "signature BAD 0x%08lx\n", st);

    free(pbSig);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
