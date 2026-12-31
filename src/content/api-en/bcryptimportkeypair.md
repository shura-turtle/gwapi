---
name: BCryptImportKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Reads back a public (or private) key stored as a blob (bundle of bytes), or given by someone else, and turns it into a key handle."
why_use: "To reuse a key previously exported and stored with BCryptExportKey, or to load someone else's public key for verify/encrypt."
related: ["BCryptExportKey", "BCryptGenerateKeyPair", "BCryptVerifySignature"]
pitfalls:
  - "pszBlobType must match the blob form exactly. Calling an RSA public blob ECCPRIVATEBLOB errors."
  - "The algorithm handle must match the blob's algorithm — for an RSA blob, open the RSA algorithm."
  - "A private blob is plaintext — stored as-is in a file, whoever gets the file gets the key. Store it encrypted, or use an NCrypt persisted key."
  - "An imported key is already finalized — no need to call BCryptFinalizeKeyPair again. (Unlike a generated key.)"
  - "hImportKey is normally NULL. Pass that key only if the blob was wrapped (encrypted) with another key."
keywords: ["bcrypt", "import key", "read key blob", "public key import", "rsapublicblob"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptImportKeyPair(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE  hImportKey,
  LPCWSTR            pszBlobType,
  BCRYPT_KEY_HANDLE *phKey,
  PUCHAR             pbInput,
  ULONG              cbInput,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Algorithm handle matching the blob's algorithm |
| hImportKey | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | BCRYPT_KEY_HANDLE | Key the blob was wrapped with — normally `NULL` |
| pszBlobType | <span class="sal sal-in">[in]</span> | LPCWSTR | Blob form name (table below) |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | Resulting key handle (OUT) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Blob bytes |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Blob size (bytes) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

### Blob types (pszBlobType)

| Constant | Value | Contents |
|---|---|---|
| `BCRYPT_RSAPUBLIC_BLOB` | L"RSAPUBLICBLOB" | RSA public key (BCRYPT_RSAKEY_BLOB + exponent + modulus) |
| `BCRYPT_RSAPRIVATE_BLOB` | L"RSAPRIVATEBLOB" | RSA public+private (including both primes) |
| `BCRYPT_RSAFULLPRIVATE_BLOB` | L"RSAFULLPRIVATEBLOB" | Full RSA private (including CRT values) |
| `BCRYPT_ECCPUBLIC_BLOB` | L"ECCPUBLICBLOB" | ECC public key (BCRYPT_ECCKEY_BLOB + X + Y) |
| `BCRYPT_ECCPRIVATE_BLOB` | L"ECCPRIVATEBLOB" | ECC private key (X + Y + private) |
| `BCRYPT_PUBLIC_KEY_BLOB` | L"PUBLICBLOB" | Generic public key |
| `BCRYPT_PRIVATE_KEY_BLOB` | L"PRIVATEBLOB" | Generic private key |

## Values

**[pszBlobType Values →](/gwapi/en/api/bcryptimportkeypair/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of the algorithm.
- **`phKey`** — handle of the imported key (OUT). Close it with BCryptDestroyKey.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/RSA/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Blob` | A key packaged as a bundle of bytes for storing in a file/memory (BLOB = Binary Large Object) |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key handle obtained, ready to use immediately |
| 0xC000000D STATUS_INVALID_PARAMETER | Blob type/algorithm mismatch, or corrupted blob |
| 0xC00000BB STATUS_NOT_SUPPORTED | The provider does not support that blob type |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL, hImported = NULL;
    ULONG cbBlob = 0, cbDone = 0;
    PUCHAR pbBlob = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* export the public key as a blob (in real use, this blob comes from a file/network) */
    BCryptExportKey(hKey, NULL, BCRYPT_RSAPUBLIC_BLOB, NULL, 0, &cbBlob, 0);
    pbBlob = (PUCHAR)malloc(cbBlob);
    BCryptExportKey(hKey, NULL, BCRYPT_RSAPUBLIC_BLOB,
                    pbBlob, cbBlob, &cbDone, 0);

    /* rebuild a key handle from the blob */
    st = BCryptImportKeyPair(hAlg, NULL, BCRYPT_RSAPUBLIC_BLOB,
                             &hImported, pbBlob, cbDone, 0);
    printf("import st=0x%08lx\n", st);

    free(pbBlob);
    BCryptDestroyKey(hImported);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
