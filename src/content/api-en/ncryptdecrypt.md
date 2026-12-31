---
name: NCryptDecrypt
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Decrypts data that was encrypted with an NCrypt private key. The private key never leaves the provider; decryption happens inside it."
why_use: "To recover an AES key in hybrid encryption, or to read a secret sent encrypted to your public key. If the key is in a TPM/smart card, it may ask for a PIN."
related: ["NCryptEncrypt", "NCryptCreatePersistedKey", "BCryptDecrypt"]
pitfalls:
  - "The padding (OAEP/PKCS1) and hash/label must exactly match those used at encryption time — otherwise you get NTE_BAD_DATA / a decryption error."
  - "A private key is required. A handle with only the public key cannot decrypt."
  - "Ask for the output size first (NULL output) — plaintext is usually smaller than ciphertext, but do not guess."
  - "Do not show outsiders the detailed error type — a padding oracle attack becomes possible. Just say \"cannot decrypt\"."
keywords: ["ncrypt", "decrypt", "rsa decrypt", "oaep", "private key"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptDecrypt(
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
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | Key handle containing the private key |
| pbInput | <span class="sal sal-in">[in]</span> | PBYTE | Ciphertext |
| cbInput | <span class="sal sal-in">[in]</span> | DWORD | Ciphertext size |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | Exactly as at encryption time — OAEP struct / `NULL` for PKCS1 |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Plaintext buffer. `NULL` to ask for the size |
| cbOutput | <span class="sal sal-in">[in]</span> | DWORD | Buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | Required / actual size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_OAEP_FLAG` (0x4) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / `NCRYPT_SILENT_FLAG` (0x40) |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm names Values →](/gwapi/en/api/ncryptdecrypt/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hKey`** — handle of the NCrypt key containing the private key.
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
| 0 ERROR_SUCCESS | Plaintext obtained |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer is too small |
| 0x80090005 NTE_BAD_DATA | Ciphertext is corrupted / padding does not match |
| 0x80090003 NTE_BAD_KEY | No private key / wrong handle |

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
    DWORD bits = 2048, cbCipher = 0, cbPlain = 0, cbDone = 0;
    PBYTE pbCipher = NULL, pbPlain = NULL;
    const char *msg = "secret-key-material";
    BCRYPT_OAEP_PADDING_INFO oaep = { BCRYPT_SHA256_ALGORITHM, NULL, 0 };

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                  NULL, 0, &cbCipher, NCRYPT_PAD_OAEP_FLAG);
    pbCipher = (PBYTE)malloc(cbCipher);
    NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                  pbCipher, cbCipher, &cbDone, NCRYPT_PAD_OAEP_FLAG);

    /* decrypt back — padding exactly as at encryption time */
    NCryptDecrypt(hKey, pbCipher, cbDone, &oaep,
                  NULL, 0, &cbPlain, NCRYPT_PAD_OAEP_FLAG);
    pbPlain = (PBYTE)malloc(cbPlain + 1);
    SECURITY_STATUS st = NCryptDecrypt(hKey, pbCipher, cbDone, &oaep,
                  pbPlain, cbPlain, &cbDone, NCRYPT_PAD_OAEP_FLAG);
    if (st == ERROR_SUCCESS) {
        pbPlain[cbDone] = 0;
        printf("plain: %s\n", pbPlain);
    }

    free(pbCipher); free(pbPlain);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
