---
name: BCryptOpenAlgorithmProvider
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  The first API to open before using an encryption / hash algorithm. You
  choose AES or SHA-256 here and get an algorithm handle; keys and hashing
  then proceed from that handle.
why_use: >-
  The entry point to BCrypt (CNG). Key and hash objects are born from the
  algorithm handle, so nothing can start without opening this. Linking
  requires <b>bcrypt.lib</b>.
related: [BCryptCloseAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptCreateHash, BCryptHash, BCryptGenRandom]
pitfalls:
  - "The return is an NTSTATUS — don't check with GetLastError(). Check BCRYPT_SUCCESS(status) or status >= 0."
  - "Close it with BCryptCloseAlgorithmProvider when done. Not closing it leaks the handle."
  - "The algorithm name is a wide string — using constants like BCRYPT_AES_ALGORITHM (L\"AES\") and BCRYPT_SHA256_ALGORITHM (L\"SHA256\") avoids mistakes."
keywords: [bcrypt, cng, aes, sha256, open algorithm, start encryption, hash]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptOpenAlgorithmProvider(
  BCRYPT_ALG_HANDLE *phAlgorithm,
  LPCWSTR            pszAlgId,
  LPCWSTR            pszImplementation,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phAlgorithm | <span class="sal sal-out">[out]</span> | BCRYPT_ALG_HANDLE* | The resulting algorithm handle is placed here (OUT) |
| pszAlgId | <span class="sal sal-in">[in]</span> | LPCWSTR | Algorithm name — `BCRYPT_AES_ALGORITHM`, `BCRYPT_SHA256_ALGORITHM`, `BCRYPT_RNG_ALGORITHM`, etc. |
| pszImplementation | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Provider name. Normally `NULL` to use the Windows default provider |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0`. For HMAC, add `BCRYPT_ALG_HANDLE_HMAC_FLAG` when opening a hash algorithm |

## Values

**[pszAlgId, dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptopenalgorithmprovider/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`phAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` true means success (status >= 0). Don't use `GetLastError()` — BCrypt does not set it.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong parameter (e.g. NULL handle pointer) |
| 0xC00000BB STATUS_NOT_SUPPORTED | The provider doesn't know that algorithm name |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    NTSTATUS st = BCryptOpenAlgorithmProvider(&hAlg,
                      BCRYPT_AES_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("fail: 0x%08lx\n", st); return 1; }

    /* set AES to CBC mode (default is ECB — should not be used) */
    st = BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
             (PUCHAR)BCRYPT_CHAIN_MODE_CBC,
             sizeof(BCRYPT_CHAIN_MODE_CBC), 0);
    if (!BCRYPT_SUCCESS(st)) { printf("mode fail\n"); }

    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
