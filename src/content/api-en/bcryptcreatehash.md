---
name: BCryptCreateHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Opens a hash object for hashing data in pieces. After opening it, feed data
  chunks one by one with BCryptHashData and finally produce the hash with
  BCryptFinishHash.
why_use: >-
  When hashing a large file (GB scale) by reading it in chunks instead of
  loading it all into memory. If you already have all the data, one-shot
  BCryptHash is easier (Windows 8+).
related: [BCryptFinishHash, BCryptHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "You must supply the buffer for the hash object yourself — ask its size first via the BCRYPT_OBJECT_LENGTH property. Don't free the buffer while the hash is in use."
  - "Call BCryptDestroyHash when done, then free the buffer."
  - "For HMAC, the algorithm must have been opened with BCRYPT_ALG_HANDLE_HMAC_FLAG, and the key is passed in pbSecret."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, hash object, sha256, chunked hash, file hash, hmac]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptCreateHash(
  BCRYPT_ALG_HANDLE   hAlgorithm,
  BCRYPT_HASH_HANDLE *phHash,
  PUCHAR              pbHashObject,
  ULONG               cbHashObject,
  PUCHAR              pbSecret,
  ULONG               cbSecret,
  ULONG               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Handle of the hash algorithm (e.g. SHA256) |
| phHash | <span class="sal sal-out">[out]</span> | BCRYPT_HASH_HANDLE* | Handle of the resulting hash (OUT) |
| pbHashObject | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer you supply to hold the hash object |
| cbHashObject | <span class="sal sal-in">[in]</span> | ULONG | Buffer size — obtained via `BCRYPT_OBJECT_LENGTH` |
| pbSecret | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | HMAC key. `NULL` for a plain hash |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | HMAC key size. `0` for a plain hash |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `0`. `BCRYPT_HASH_REUSABLE_FLAG` if you want to duplicate the hash handle (Windows 8+) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptcreatehash/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **`phHash`** — handle of the object. Obtained from: the relevant create/open API. Required access: only within the access requested when opening it.
- **`dwFlags`** — handle of a window. Obtained from: CreateWindowExW / FindWindowW. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `BCRYPT_HASH_HANDLE` | Handle of a BCrypt hash operation |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **Flags** | Options switched on/off one bit at a time. Combine with `\|` (OR), e.g. `GENERIC_READ \| GENERIC_WRITE` |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | Buffer too small, or a secret given without the HMAC flag |
| 0xC0000008 STATUS_INVALID_HANDLE | Invalid algorithm handle |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_HASH_HANDLE hHash = NULL;
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    BYTE hash[32];
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);

    st = BCryptCreateHash(hAlg, &hHash, pbObj, cbObj, NULL, 0, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* feed the data in pieces */
    BCryptHashData(hHash, (PUCHAR)"hello ", 6, 0);
    BCryptHashData(hHash, (PUCHAR)"gwapi", 5, 0);

    st = BCryptFinishHash(hHash, hash, sizeof(hash), 0);
    if (BCRYPT_SUCCESS(st)) {
        for (int i = 0; i < 32; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    BCryptDestroyHash(hHash);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
