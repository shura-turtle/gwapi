---
name: BCryptHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 8+
summary: >-
  Hashes a whole piece of data in one call, producing a fingerprint-like
  digest. With SHA-256, however large the data, the hash is always 32 bytes.
why_use: >-
  Checking whether a file/data changed, storing passwords (with salt), and
  as the basis for signing. If you already have all the data, this one call
  replaces the three steps CreateHash → HashData → FinishHash.
related: [BCryptCreateHash, BCryptFinishHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Available from Windows 8 — not on Vista/7. If you must support those, use the BCryptCreateHash path."
  - "The output buffer must be exactly the hash size (SHA-256 = 32). You can ask the size via the BCRYPT_HASH_LENGTH property."
  - "For HMAC, open the algorithm with BCRYPT_ALG_HANDLE_HMAC_FLAG and pass the HMAC key in pbSecret. For a plain hash, pbSecret = NULL, cbSecret = 0."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, sha256, hash, fingerprint, digest, hmac, one-shot]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptHash(
  BCRYPT_ALG_HANDLE hAlgorithm,
  PUCHAR            pbSecret,
  ULONG             cbSecret,
  PUCHAR            pbInput,
  ULONG             cbInput,
  PUCHAR            pbOutput,
  ULONG             cbOutput
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Handle of the hash algorithm (e.g. SHA256) |
| pbSecret | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | HMAC key. `NULL` for a plain hash |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | HMAC key size. `0` for a plain hash |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Data to hash |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Data size |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer for the hash |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer size — exactly the hash size (SHA-256 = 32) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcrypthash/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong output size, or wrong handle |
| 0xC0000008 STATUS_INVALID_HANDLE | Invalid algorithm handle |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BYTE hash[32]; /* SHA-256 = 32 bytes */
    const char *msg = "hello gwapi";
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg,
             BCRYPT_SHA256_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    st = BCryptHash(hAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
             hash, sizeof(hash));
    if (BCRYPT_SUCCESS(st)) {
        for (int i = 0; i < 32; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
