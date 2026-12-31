---
name: BCryptDestroyKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Closes a BCrypt key handle and clears the key material from memory. Call it every time you finish using a key."
why_use: "To avoid handle leaks and keep private/symmetric keys from lingering in memory. It cannot be closed with CloseHandle — only this API works."
related: ["BCryptGenerateKeyPair", "BCryptGenerateSymmetricKey", "BCryptImportKeyPair", "BCryptCloseAlgorithmProvider"]
pitfalls:
  - "Don't close an already-closed handle again — it errors, or worse, may close a different key. Reset the handle to NULL after closing."
  - "For a symmetric key, this API does not clear the object buffer you supplied (pbKeyObject) — after BCryptDestroyKey you must SecureZeroMemory + free it yourself. Wrong order (freeing the buffer first) crashes."
  - "Passing a NULL handle returns STATUS_INVALID_HANDLE — in cleanup code, checking for NULL first is safer."
  - "Don't close an algorithm handle with this — use BCryptCloseAlgorithmProvider."
keywords: ["bcrypt", "destroy key", "close key", "handle leak", "cleanup"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDestroyKey(
  BCRYPT_KEY_HANDLE hKey
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Key handle to close |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptdestroykey/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the key to close. Never reuse this handle after closing.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Handle` | A handle given by Windows — not the object itself. Handles of different types cannot be mixed |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key closed |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed / NULL |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* ... use the key ... */

    if (hKey) {
        BCryptDestroyKey(hKey);
        hKey = NULL;          /* prevent double-close */
    }
    BCryptCloseAlgorithmProvider(hAlg, 0);
    printf("cleaned up\n");
    return 0;
}
```
