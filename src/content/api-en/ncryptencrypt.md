---
name: NCryptEncrypt
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Encrypts data with an NCrypt key (a stored key). Normally used to encrypt a small key with an RSA public key."
why_use: "Large data is not encrypted directly with RSA — this is used in the hybrid pattern where a small AES key is encrypted with the RSA public key and sent. Only the holder of the private key can decrypt it back with NCryptDecrypt."
related: ["NCryptDecrypt", "NCryptCreatePersistedKey", "BCryptEncrypt"]
pitfalls:
  - "Data encryptable with RSA must be smaller than the key size — with a 2048-bit key + OAEP-SHA256, only about 190 bytes. For large data use AES + RSA hybrid."
  - "You must choose padding — OAEP (`NCRYPT_PAD_OAEP_FLAG`) for new code; PKCS#1 v1.5 (`NCRYPT_PAD_PKCS1_FLAG`) is the old one. For OAEP, pPaddingInfo is BCRYPT_OAEP_PADDING_INFO {pszAlgId, pbLabel, cbLabel}."
  - "Ask for the output size first — call with pbOutput = NULL and take the size from pcbResult (two-call)."
  - "Only the public key is needed — encrypting does not require the private key."
keywords: ["ncrypt", "encrypt", "rsa encrypt", "oaep", "public key encrypt"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptEncrypt(
  NCRYPT_KEY_HANDLE hKey,
  PBYTE             pbInput,
  DWORD             cbInput,
  VOID             *pPaddingInfo,
  PBYTE             pbOutput,
  DWORD             cbOutput,
  DWORD            *pcbResult,
  DWORD             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | Key handle (having the public key is enough) |
| pbInput | <span class="sal sal-in">[in]</span> | PBYTE | Data to encrypt |
| cbInput | <span class="sal sal-in">[in]</span> | DWORD | Data size (bytes) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | `BCRYPT_OAEP_PADDING_INFO` for OAEP, `NULL` for PKCS1 |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Ciphertext buffer. `NULL` to ask for the size |
| cbOutput | <span class="sal sal-in">[in]</span> | DWORD | Buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | Required / actual size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_OAEP_FLAG` (0x4) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / `NCRYPT_SILENT_FLAG` (0x40) |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm names Values →](/gwapi/en/api/ncryptencrypt/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hKey`** — handle of the NCrypt key. Where you get it: NCryptCreatePersistedKey / NCryptOpenKey / NCryptImportKey.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number matches, a different type will not work.
- Close after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `NCRYPT_KEY_HANDLE` | Handle of an NCrypt key — points to a key stored in a provider (or a temporary key). Closed with NCryptFreeObject |
| `PBYTE` | Address of a byte buffer (BYTE*) — NCrypt uses this instead of PUCHAR |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `VOID*` | A generic address accepting any struct type — given this way because the struct differs per algorithm |
| `SECURITY_STATUS` | Status code returned by NCrypt (LONG). `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code (0x8009xxxx) |
| `Padding` | Bytes added to fill a block / make the form correct. Used in RSA sign/encrypt and in AES-CBC |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, an error occurs |
| `NULL` | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Returns a `SECURITY_STATUS`. `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code — not `GetLastError()`; check the return value itself.

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Ciphertext obtained |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer is too small — the required size is in pcbResult |
| 0x80090003 NTE_BAD_KEY | Wrong key handle / cannot encrypt with this key |
| 0x80090027 NTE_INVALID_PARAMETER | Data too large, padding does not match |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    DWORD bits = 2048, cbOut = 0, cbDone = 0;
    PBYTE pbOut = NULL;
    const char *msg = "secret-key-material";   /* only small data can be encrypted */
    BCRYPT_OAEP_PADDING_INFO oaep = { BCRYPT_SHA256_ALGORITHM, NULL, 0 };
    SECURITY_STATUS st;

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    /* NULL name = temporary key (not stored) */
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    st = NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                       NULL, 0, &cbOut, NCRYPT_PAD_OAEP_FLAG);
    if (st != ERROR_SUCCESS) return 1;
    pbOut = (PBYTE)malloc(cbOut);
    st = NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                       pbOut, cbOut, &cbDone, NCRYPT_PAD_OAEP_FLAG);
    printf("cipher %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbOut);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
