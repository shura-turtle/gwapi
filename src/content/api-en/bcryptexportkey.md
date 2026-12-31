---
name: BCryptExportKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Exports a key handle as a blob (a bundle of bytes) — for saving to a file or sending a public key to someone else."
why_use: "To share a public key, and to save a private key for later use. Read it back with BCryptImportKeyPair."
related: ["BCryptImportKeyPair", "BCryptGenerateKeyPair", "CryptBinaryToStringW"]
pitfalls:
  - "**A private blob is plaintext** — if you store it unencrypted, anyone who can read the file gets the key. A public blob is fine to share."
  - "Ask the output size first (one call with NULL output), then allocate the buffer and call again — the two-call pattern."
  - "For a symmetric key (AES), BCRYPT_KEY_DATA_BLOB (L\"KeyDataBlob\") exports the raw key bytes. BCRYPT_OPAQUE_KEY_BLOB is a form reusable only on this machine/provider."
  - "hExportKey is normally NULL. Pass another key only if you want to wrap the blob."
keywords: ["bcrypt", "export key", "key blob", "share public key", "rsapublicblob"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptExportKey(
  BCRYPT_KEY_HANDLE hKey,
  BCRYPT_KEY_HANDLE hExportKey,
  LPCWSTR           pszBlobType,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Handle of the key to export (already finalized) |
| hExportKey | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | BCRYPT_KEY_HANDLE | Key to wrap the blob with — normally `NULL` |
| pszBlobType | <span class="sal sal-in">[in]</span> | LPCWSTR | Desired blob form (same table as the BCryptImportKeyPair page) |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer for the blob. `NULL` to ask the required size |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Required / actual blob size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

### Common blob types

| Constant | Value | When |
|---|---|---|
| `BCRYPT_RSAPUBLIC_BLOB` | L"RSAPUBLICBLOB" | Sharing an RSA public key |
| `BCRYPT_RSAFULLPRIVATE_BLOB` | L"RSAFULLPRIVATEBLOB" | Storing a full RSA private key (**plaintext warning**) |
| `BCRYPT_ECCPUBLIC_BLOB` | L"ECCPUBLICBLOB" | ECC public key |
| `BCRYPT_ECCPRIVATE_BLOB` | L"ECCPRIVATEBLOB" | ECC private key (**plaintext warning**) |
| `BCRYPT_KEY_DATA_BLOB` | L"KeyDataBlob" | Raw bytes of a symmetric key |
| `BCRYPT_OPAQUE_KEY_BLOB` | L"OpaqueKeyBlob" | Form reusable only with this provider |

## Values

**[pszBlobType Values →](/gwapi/en/api/bcryptexportkey/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the key to export. After exporting, the handle remains usable; no need to close it yet.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Blob` | A key packaged as a bundle of bytes for storing in a file/memory (BLOB = Binary Large Object) |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, it errors |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Blob obtained |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer too small — pcbResult holds the required size |
| 0xC000000D STATUS_INVALID_PARAMETER | Blob type doesn't match the key type |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    ULONG cbBlob = 0, cbDone = 0;
    PUCHAR pbBlob = NULL;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_ECDSA_P256_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 256, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* 1) ask the blob size */
    BCryptExportKey(hKey, NULL, BCRYPT_ECCPUBLIC_BLOB, NULL, 0, &cbBlob, 0);
    pbBlob = (PUCHAR)malloc(cbBlob);

    /* 2) actually export — this blob can be saved to a file / sent to others */
    NTSTATUS st = BCryptExportKey(hKey, NULL, BCRYPT_ECCPUBLIC_BLOB,
                                  pbBlob, cbBlob, &cbDone, 0);
    printf("public blob %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbBlob);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
