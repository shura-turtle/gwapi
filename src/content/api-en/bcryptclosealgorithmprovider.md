---
name: BCryptCloseAlgorithmProvider
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Closes an algorithm handle opened with BCryptOpenAlgorithmProvider. The
  matching cleanup API to call when you are done.
why_use: >-
  To avoid handle leaks. In a long-running program, accumulating handles can
  exhaust resources.
related: [BCryptOpenAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptCreateHash]
pitfalls:
  - "Safest to destroy the key/hash handles created from this algorithm first, then close it."
  - "dwFlags is reserved — pass 0 only."
  - "Don't close or reuse an already-closed handle."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, close, handle leak, cleanup]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptCloseAlgorithmProvider(
  BCRYPT_ALG_HANDLE hAlgorithm,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Handle of the algorithm to close |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Must be `0` (reserved) |

## Values

**[pszAlgId, dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptclosealgorithmprovider/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000008 STATUS_INVALID_HANDLE | Invalid / already-closed handle |

## Example

```c
BCRYPT_ALG_HANDLE hAlg = NULL;
NTSTATUS st = BCryptOpenAlgorithmProvider(&hAlg,
                  BCRYPT_SHA256_ALGORITHM, NULL, 0);
if (BCRYPT_SUCCESS(st)) {
    /* ... hash work ... */
    BCryptCloseAlgorithmProvider(hAlg, 0);
    hAlg = NULL;
}
```
