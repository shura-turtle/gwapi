---
name: BCryptSignHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Signs a hash value (e.g. a 32-byte SHA-256) with a private key. You don't sign large data directly — hash first, then sign the hash."
why_use: "To prove 'this data really came from me and wasn't altered in between'. The verifying side checks it with BCryptVerifySignature using the public key."
related: ["BCryptVerifySignature", "BCryptGenerateKeyPair", "BCryptHash", "NCryptSignHash"]
pitfalls:
  - "The input is not data, it must be a **hash**. Exactly 32 bytes for SHA-256. Passing data directly errors / makes the signature meaningless."
  - "For RSA you must choose padding — PKCS#1 v1.5 (`BCRYPT_PAD_PKCS1`) is the old one, PSS (`BCRYPT_PAD_PSS`) is newer and safer. The pszAlgId in the padding info struct must be the hash algorithm name."
  - "For ECDSA, pPaddingInfo = NULL, dwFlags = 0. The signature is in r||s form (64 bytes for P-256)."
  - "Don't guess the output size — call first with a NULL output and take the size from pcbResult (two-call pattern)."
  - "The handle must contain the private key. With only the public key, you cannot sign."
keywords: ["bcrypt", "sign hash", "signing", "rsa pss", "pkcs1", "ecdsa signature"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptSignHash(
  BCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PUCHAR            pbInput,
  ULONG             cbInput,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Key handle containing the private key (already finalized) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | `BCRYPT_PKCS1_PADDING_INFO` for RSA PKCS1, `BCRYPT_PSS_PADDING_INFO` for PSS, `NULL` for ECDSA |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | The **hash** value to sign |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Hash size (32 for SHA-256) |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer for the signature. `NULL` to ask the required size |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Required / actual signature size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_PAD_PKCS1` (0x2) / `BCRYPT_PAD_PSS` (0x8) / `0` for ECDSA |

### Padding structs

```c
typedef struct _BCRYPT_PKCS1_PADDING_INFO {
    LPCWSTR pszAlgId;   // hash name such as L"SHA256"
} BCRYPT_PKCS1_PADDING_INFO;

typedef struct _BCRYPT_PSS_PADDING_INFO {
    LPCWSTR pszAlgId;   // hash name
    ULONG   cbSalt;     // salt size (bytes) — use something like the hash size
} BCRYPT_PSS_PADDING_INFO;
```

| dwFlags | Value | When |
|---|---|---|
| `BCRYPT_PAD_PKCS1` | 0x00000002 | RSA PKCS#1 v1.5 (for interop with old systems) |
| `BCRYPT_PAD_PSS` | 0x00000008 | RSA-PSS (this one for new code) |
| `0` | 0 | ECDSA / DSA (no padding) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptsignhash/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the key containing the private key. Obtained from: BCryptGenerateKeyPair + BCryptFinalizeKeyPair, or BCryptImportKeyPair.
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
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, it errors |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Signature obtained |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer too small — pcbResult holds the required size |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong hash size, padding flag/struct mismatch, or not yet finalized |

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
    BCRYPT_PSS_PADDING_INFO pss = { BCRYPT_SHA256_ALGORITHM, 32 };
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* 1) SHA-256 hash the data first */
    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    /* 2) ask the signature size */
    st = BCryptSignHash(hKey, &pss, hash, sizeof(hash),
                        NULL, 0, &cbSig, BCRYPT_PAD_PSS);
    if (!BCRYPT_SUCCESS(st)) return 1;
    pbSig = (PUCHAR)malloc(cbSig);

    /* 3) actually sign */
    st = BCryptSignHash(hKey, &pss, hash, sizeof(hash),
                        pbSig, cbSig, &cbDone, BCRYPT_PAD_PSS);
    printf("sig %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbSig);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
