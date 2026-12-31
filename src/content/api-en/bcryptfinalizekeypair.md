---
name: BCryptFinalizeKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Turns the key shell built by BCryptGenerateKeyPair (or BCryptImportKeyPair) into a real key. Without this call, the key cannot be used."
why_use: "Because key creation and property setting are separate steps. The order is Generate → (SetProperty if needed) → Finalize → use."
related: ["BCryptGenerateKeyPair", "BCryptImportKeyPair", "BCryptSetProperty", "BCryptSignHash"]
pitfalls:
  - "Calling BCryptSignHash / BCryptExportKey without finalizing fails with STATUS_INVALID_PARAMETER (0xC000000D)."
  - "After finalizing, properties can no longer be changed — set curve/length etc. beforehand."
  - "You cannot finalize twice."
  - "Creating an RSA key can be slow (hundreds of milliseconds for 2048-bit) — the real computation happens at the finalize step. Don't call it on the UI thread."
keywords: ["bcrypt", "finalize key", "rsa", "ecdsa"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptFinalizeKeyPair(
  BCRYPT_KEY_HANDLE hKey,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Key handle from BCryptGenerateKeyPair / BCryptImportKeyPair |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptfinalizekeypair/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of the shell-stage key. After finalizing, keep using this same handle (you don't get a new one).
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — not the key itself. Close it with BCryptDestroyKey |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Handle` | A handle given by Windows — not the object itself. Handles of different types cannot be mixed |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key is ready to use |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong handle, or called again on an already-finalized key |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;

    /* ECDSA P-256: the curve is part of the algorithm ID itself */
    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_ECDSA_P256_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 256, 0);

    /* to change a property, call BCryptSetProperty here first */
    NTSTATUS st = BCryptFinalizeKeyPair(hKey, 0);
    printf("finalize st=0x%08lx\n", st);

    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
