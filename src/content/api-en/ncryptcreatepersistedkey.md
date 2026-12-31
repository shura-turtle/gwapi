---
name: NCryptCreatePersistedKey
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Starts creating a new key to be stored by name in a provider. It is only really stored after you set properties and call NCryptFinalizeKey."
why_use: "When you do not want to store a private key as plaintext in your own file. Windows stores it protected under the user account, and you can reopen it later by name with NCryptOpenKey."
related: ["NCryptOpenStorageProvider", "NCryptSignHash", "NCryptEncrypt", "BCryptGenerateKeyPair"]
pitfalls:
  - "Calling this alone is not enough — set properties with NCryptSetProperty (e.g. NCRYPT_LENGTH_PROPERTY) and call NCryptFinalizeKey. Without finalizing, the key cannot be used and is not stored."
  - "pszKeyName = NULL makes only a temporary (ephemeral) key — it is not stored. It becomes persisted only when you give it a name."
  - "If a key with the same name already exists you get NTE_EXISTS (0x8009000F). Add NCRYPT_OVERWRITE_KEY_FLAG to replace it — but beware, the old key will be gone."
  - "Without NCRYPT_MACHINE_KEY_FLAG the key is for the current user only. With it, it is for the whole machine (usually needs admin rights)."
  - "dwLegacyKeySpec is normally 0. Algorithm names are BCRYPT_RSA_ALGORITHM (L\"RSA\"), NCRYPT_ECDSA_P256_ALGORITHM, etc. — constants from bcrypt.h can also be used."
keywords: ["ncrypt", "persisted key", "store key", "create rsa key", "key store"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptCreatePersistedKey(
  NCRYPT_PROV_HANDLE  hProvider,
  NCRYPT_KEY_HANDLE  *phKey,
  LPCWSTR             pszAlgId,
  LPCWSTR             pszKeyName,
  DWORD               dwLegacyKeySpec,
  DWORD               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProvider | <span class="sal sal-in">[in]</span> | NCRYPT_PROV_HANDLE | Provider handle from NCryptOpenStorageProvider |
| phKey | <span class="sal sal-out">[out]</span> | NCRYPT_KEY_HANDLE* | The key handle you get back (OUT) |
| pszAlgId | <span class="sal sal-in">[in]</span> | LPCWSTR | Algorithm name — `BCRYPT_RSA_ALGORITHM` L"RSA", `NCRYPT_ECDSA_P256_ALGORITHM` L"ECDSA_P256", etc. |
| pszKeyName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Key name — reopen it later with this name. `NULL` means a temporary key |
| dwLegacyKeySpec | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_MACHINE_KEY_FLAG` (0x20) whole machine, `NCRYPT_OVERWRITE_KEY_FLAG` (0x80) replace, `NCRYPT_SILENT_FLAG` (0x40) no UI |

### Properties commonly set before finalize (with NCryptSetProperty)

| Constant | Value | Meaning |
|---|---|---|
| `NCRYPT_LENGTH_PROPERTY` | L"Length" | Key size in bits (DWORD) — 2048/3072 for RSA |
| `NCRYPT_EXPORT_POLICY_PROPERTY` | L"Export Policy" | Whether export is allowed (DWORD) — `NCRYPT_ALLOW_EXPORT_FLAG` (0x1) |
| `NCRYPT_KEY_USAGE_PROPERTY` | L"Key Usage" | Permitted uses — `NCRYPT_ALLOW_SIGNING_FLAG` (0x2), `NCRYPT_ALLOW_DECRYPT_FLAG` (0x1) |
| `NCRYPT_UI_POLICY_PROPERTY` | L"UI Policy" | Whether a PIN/approval is requested on each use |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm names Values →](/gwapi/en/api/ncryptcreatepersistedkey/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hProvider`** — handle of the provider.
- **`phKey`** — handle of the key (OUT). Close the handle with NCryptFreeObject (the key itself stays in the store; use NCryptDeleteKey to delete it).
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number matches, a different type will not work.
- Close after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `NCRYPT_PROV_HANDLE` | Handle of a key storage provider (where keys are stored) — from NCryptOpenStorageProvider, closed with NCryptFreeObject |
| `NCRYPT_KEY_HANDLE` | Handle of an NCrypt key — points to a key stored in a provider (or a temporary key). Closed with NCryptFreeObject |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `SECURITY_STATUS` | Status code returned by NCrypt (LONG). `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code (0x8009xxxx) |
| `Provider` | The component that actually does the crypto work. In BCrypt an algorithm provider; in NCrypt a key storage provider (KSP) |
| `NULL` | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Returns a `SECURITY_STATUS`. `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code — not `GetLastError()`; check the return value itself.

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Key shell created (still needs finalizing) |
| 0x8009000F NTE_EXISTS | A key with the same name already exists |
| 0x80090029 NTE_NOT_SUPPORTED | The provider does not support the algorithm |
| 0x80090026 NTE_INVALID_HANDLE | The provider handle is wrong |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    DWORD bits = 2048;
    SECURITY_STATUS st;

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);

    /* start creating a named RSA key (NULL name = temporary) */
    st = NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                                  L"gwapi-demo-key", 0, 0);
    if (st != ERROR_SUCCESS) { printf("create 0x%08lx\n", st); return 1; }

    /* set the key size before finalize */
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), NCRYPT_PERSIST_FLAG);

    /* only at this step is it really created and stored */
    st = NCryptFinalizeKey(hKey, 0);
    printf("finalize st=0x%08lx\n", st);

    NCryptFreeObject(hKey);     /* closes only the handle; the key stays in the store */
    NCryptFreeObject(hProv);
    return st == ERROR_SUCCESS ? 0 : 1;
}
```
