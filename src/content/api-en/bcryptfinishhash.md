---
name: BCryptFinishHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Produces the final hash value of all the data fed in with BCryptHashData.
  The last of the three hashing steps.
why_use: >-
  The end of the chunked-hashing path. After this call the hash handle can
  no longer be used (without the reusable flag) — close it with
  BCryptDestroyHash.
related: [BCryptCreateHash, BCryptHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "The output buffer must be exactly the hash size (SHA-256 = 32, SHA-1 = 20). If unsure, ask via the BCRYPT_HASH_LENGTH property."
  - "You cannot call HashData again on a finished handle. For a new hash, start over from BCryptCreateHash."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, finish hash, sha256]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptFinishHash(
  BCRYPT_HASH_HANDLE hHash,
  PUCHAR             pbOutput,
  ULONG              cbOutput,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHash | <span class="sal sal-in">[in]</span> | BCRYPT_HASH_HANDLE | Handle from BCryptCreateHash |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer for the hash |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer size — exactly the hash size |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Must be `0` (reserved) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptfinishhash/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hHash`** — handle of the object. Obtained from: BCryptCreateHash. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_HASH_HANDLE` | Handle of a BCrypt hash operation |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong output size |
| 0xC0000008 STATUS_INVALID_HANDLE | Invalid hash handle / already finished |

## Example

```c
/* assumes hAlg, hHash were opened with BCryptCreateHash
   and data already fed in with BCryptHashData */
DWORD cbHash = 0, cbData = 0;
PUCHAR pbHash = NULL;
NTSTATUS st;

/* ask how big the hash is (32 for SHA-256) */
BCryptGetProperty(hAlg, BCRYPT_HASH_LENGTH,
    (PUCHAR)&cbHash, sizeof(cbHash), &cbData, 0);
pbHash = (PUCHAR)malloc(cbHash);

st = BCryptFinishHash(hHash, pbHash, cbHash, 0);
if (BCRYPT_SUCCESS(st)) {
    for (DWORD i = 0; i < cbHash; i++) printf("%02x", pbHash[i]);
    printf("\n");
}
free(pbHash);
BCryptDestroyHash(hHash);
```
