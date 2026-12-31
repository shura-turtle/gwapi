---
name: BCryptGenerateSymmetricKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Turns secret key bytes you already have (e.g. 32 bytes for AES-256) into a
  key handle BCrypt can use. Despite "Generate" in the name, it does not
  create a new random key — it just puts the bytes you give into a key object.
why_use: >-
  BCryptEncrypt / BCryptDecrypt do not accept raw bytes directly, only a key
  handle. So before encrypting you must first build a key handle with this API.
related: [BCryptOpenAlgorithmProvider, BCryptEncrypt, BCryptDecrypt, BCryptGenRandom]
pitfalls:
  - "You must allocate memory for the key object yourself. Ask its size first with BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH, ...) — don't guess."
  - "The key object buffer must stay alive while the key is in use; don't free it. When done, call BCryptDestroyKey, then free."
  - "Set the chaining mode (CBC/GCM etc.) on the algorithm handle via the BCRYPT_CHAINING_MODE property before creating the key."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, aes key, symmetric key, create key, secret key, object length]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenerateSymmetricKey(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE *phKey,
  PUCHAR             pbKeyObject,
  ULONG              cbKeyObject,
  PUCHAR             pbSecret,
  ULONG              cbSecret,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Handle from BCryptOpenAlgorithmProvider (e.g. AES) |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | Handle of the resulting key (OUT) |
| pbKeyObject | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer you supply to hold the key object |
| cbKeyObject | <span class="sal sal-in">[in]</span> | ULONG | That buffer's size — obtained via `BCRYPT_OBJECT_LENGTH` |
| pbSecret | <span class="sal sal-in">[in]</span> | PUCHAR | The actual key bytes (32 bytes for AES-256) |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | Key bytes size |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Must be `0` (reserved) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptgeneratesymmetrickey/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **`phKey`** — handle of a registry key. Obtained from: RegOpenKeyExW / RegCreateKeyExW. Required access: only within the requested access such as KEY_READ/KEY_WRITE.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — obtained from BCryptGenerateSymmetricKey etc. |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong key size (AES accepts only 16/24/32 bytes), or buffer too small |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong algorithm handle |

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
    BYTE secret[32] = {0}; /* in real use, this must come from a secure source */
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* ask how big the key object is first */
    st = BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
             (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    if (!BCRYPT_SUCCESS(st)) goto done;
    pbObj = (PUCHAR)malloc(cbObj);

    st = BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
             secret, sizeof(secret), 0);
    printf(BCRYPT_SUCCESS(st) ? "key ok\n" : "key fail 0x%08lx\n", st);

done:
    if (hKey) BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
