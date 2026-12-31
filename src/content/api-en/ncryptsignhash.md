---
name: NCryptSignHash
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Signs a hash with a stored private key. The same as BCryptSignHash, but the key lives in a provider (store/TPM/smart card)."
why_use: "For signing with a key tied to a certificate, or a key inside a TPM. The private key never comes out into memory — that is NCrypt's main advantage."
related: ["BCryptSignHash", "BCryptVerifySignature", "NCryptCreatePersistedKey", "CertFindCertificateInStore"]
pitfalls:
  - "The input is not data; it must be a hash (32 bytes for SHA-256)."
  - "RSA padding is the same as in BCrypt — PSS (`NCRYPT_PAD_PSS_FLAG` 0x8) is the new one, PKCS1 (`NCRYPT_PAD_PKCS1_FLAG` 0x2) is the old one. The structs are also BCRYPT_PSS_PADDING_INFO / BCRYPT_PKCS1_PADDING_INFO."
  - "If the key has a PIN/UI policy, a dialog may appear on every signing. With NCRYPT_SILENT_FLAG it will error without showing UI."
  - "Ask for the output size first (NULL output, two-call). The verifying side can use BCryptVerifySignature with the public key."
keywords: ["ncrypt", "sign hash", "sign", "tpm", "smart card", "certificate key"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptSignHash(
  NCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PBYTE             pbHashValue,
  DWORD             cbHashValue,
  PBYTE             pbSignature,
  DWORD             cbSignature,
  DWORD            *pcbResult,
  DWORD             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | NCrypt key handle containing the private key |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | PKCS1/PSS struct for RSA, `NULL` for ECDSA |
| pbHashValue | <span class="sal sal-in">[in]</span> | PBYTE | Hash to sign |
| cbHashValue | <span class="sal sal-in">[in]</span> | DWORD | Hash size |
| pbSignature | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Signature buffer. `NULL` to ask for the size |
| cbSignature | <span class="sal sal-in">[in]</span> | DWORD | Buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | Required / actual size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_PSS_FLAG` (0x8) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / `0` for ECDSA; `NCRYPT_SILENT_FLAG` (0x40) can be combined |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm names Values →](/gwapi/en/api/ncryptsignhash/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hKey`** — handle of the private key inside the provider. The key material itself stays behind the handle.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number matches, a different type will not work.
- Close after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `NCRYPT_KEY_HANDLE` | Handle of an NCrypt key — points to a key stored in a provider (or a temporary key). Closed with NCryptFreeObject |
| `PBYTE` | Address of a byte buffer (BYTE*) — NCrypt uses this instead of PUCHAR |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `VOID*` | A generic address accepting any struct type — given this way because the struct differs per algorithm |
| `SECURITY_STATUS` | Status code returned by NCrypt (LONG). `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code (0x8009xxxx) |
| `Hash` | Data converted to a fixed-size fingerprint-like value (32 bytes for SHA-256). Change the data slightly and the hash changes completely |
| `Signature` | The value of a hash signed with the private key — verifiable with the public key, cannot be forged |
| `Padding` | Bytes added to fill a block / make the form correct. Used in RSA sign/encrypt and in AES-CBC |
| `NULL` | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Returns a `SECURITY_STATUS`. `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code — not `GetLastError()`; check the return value itself.

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Signature obtained |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer is too small — the required size is in pcbResult |
| 0x80090003 NTE_BAD_KEY | Wrong key handle / no signing right |
| 0x80090027 NTE_INVALID_PARAMETER | Hash size / padding does not match |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "ncrypt.lib")
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    BCRYPT_ALG_HANDLE hHashAlg = NULL;
    DWORD bits = 2048, cbSig = 0, cbDone = 0;
    PBYTE pbSig = NULL;
    BYTE hash[32];
    const char *msg = "hello gwapi";
    BCRYPT_PSS_PADDING_INFO pss = { BCRYPT_SHA256_ALGORITHM, 32 };

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);   /* temporary key */
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    NCryptSignHash(hKey, &pss, hash, sizeof(hash),
                   NULL, 0, &cbSig, NCRYPT_PAD_PSS_FLAG);
    pbSig = (PBYTE)malloc(cbSig);
    SECURITY_STATUS st = NCryptSignHash(hKey, &pss, hash, sizeof(hash),
                   pbSig, cbSig, &cbDone, NCRYPT_PAD_PSS_FLAG);
    printf("sig %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbSig);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
