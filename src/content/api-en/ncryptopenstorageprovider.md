---
name: NCryptOpenStorageProvider
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Opens a key storage provider (KSP — the place that stores keys) and gets a provider handle. All NCrypt work starts here."
why_use: "BCrypt keeps keys only in memory. NCrypt stores keys by name in the Windows key store / TPM / smart card — the key remains even after the program closes and reopens."
related: ["NCryptCreatePersistedKey", "NCryptEncrypt", "NCryptSignHash"]
pitfalls:
  - "A wrong provider name gives NTE_PROV_NOT_FOUND (0x80090014). Using the constant makes fewer mistakes."
  - "Close it after use with NCryptFreeObject — not CloseHandle."
  - "The return is a SECURITY_STATUS — check against ERROR_SUCCESS (0), not GetLastError()."
  - "Linking needs ncrypt.lib (different from bcrypt.lib)."
keywords: ["ncrypt", "key storage provider", "ksp", "open provider", "tpm", "smart card"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptOpenStorageProvider(
  NCRYPT_PROV_HANDLE *phProvider,
  LPCWSTR             pszProviderName,
  DWORD               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phProvider | <span class="sal sal-out">[out]</span> | NCRYPT_PROV_HANDLE* | The provider handle you get back (OUT) |
| pszProviderName | <span class="sal sal-in">[in]</span> | LPCWSTR | Provider name (table below) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |

### Provider names

| Constant | Value | What it is |
|---|---|---|
| `MS_KEY_STORAGE_PROVIDER` | L"Microsoft Software Key Storage Provider" | The normal software store (most commonly used) |
| `MS_PLATFORM_KEY_STORAGE_PROVIDER` | L"Microsoft Platform Crypto Provider" | Stores keys in the TPM chip — the key never leaves the machine |
| `MS_SMART_CARD_KEY_STORAGE_PROVIDER` | L"Microsoft Smart Card Key Storage Provider" | Keys on a smart card |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm names Values →](/gwapi/en/api/ncryptopenstorageprovider/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`phProvider`** — handle of the provider (OUT). Pass it to NCryptCreatePersistedKey and the like; close it with NCryptFreeObject.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number matches, a different type will not work.
- Close after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `NCRYPT_PROV_HANDLE` | Handle of a key storage provider (where keys are stored) — from NCryptOpenStorageProvider, closed with NCryptFreeObject |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `SECURITY_STATUS` | Status code returned by NCrypt (LONG). `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code (0x8009xxxx) |
| `Provider` | The component that actually does the crypto work. In BCrypt an algorithm provider; in NCrypt a key storage provider (KSP) |
| `NULL` | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Returns a `SECURITY_STATUS`. `ERROR_SUCCESS` (0) means success. On failure it returns an NTE_* code — not `GetLastError()`; check the return value itself.

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Provider opened |
| 0x80090014 NTE_PROV_NOT_FOUND | Provider name does not exist / not installed (e.g. opening the platform provider on a machine without a TPM) |
| 0x80090027 NTE_INVALID_PARAMETER | A parameter is wrong |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <stdio.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    SECURITY_STATUS st = NCryptOpenStorageProvider(
        &hProv, MS_KEY_STORAGE_PROVIDER, 0);
    if (st != ERROR_SUCCESS) {
        printf("open fail 0x%08lx\n", st);
        return 1;
    }
    printf("provider open\n");

    /* from this handle, continue with NCryptCreatePersistedKey etc. */
    NCryptFreeObject(hProv);
    return 0;
}
```
