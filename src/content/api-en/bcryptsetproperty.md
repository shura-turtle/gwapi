---
name: BCryptSetProperty
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Sets a property of a BCrypt object (algorithm / key / hash). Most commonly used to choose AES's chaining mode (CBC/GCM)."
why_use: "To tune behavior after opening an algorithm — e.g. switching AES from ECB (default, insecure) to CBC/GCM. The mode must be set before creating the key."
related: ["BCryptGetProperty", "BCryptOpenAlgorithmProvider", "BCryptEncrypt"]
pitfalls:
  - "The AES chaining mode cannot be changed after creating the key — set it right after BCryptOpenAlgorithmProvider, then call BCryptGenerateSymmetricKey."
  - "For string properties, cbInput is not the character count but the **byte size** (for a wide string, including the final \\\\0). Using sizeof(BCRYPT_CHAIN_MODE_CBC) avoids mistakes."
  - "Not every property is writable — things like BCRYPT_OBJECT_LENGTH are read-only (BCryptGetProperty)."
  - "The default chaining mode is ECB — it leaks patterns and should not be used. Choose CBC or GCM."
keywords: ["bcrypt", "set property", "chaining mode", "cbc", "gcm", "ecb", "aes mode"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptSetProperty(
  BCRYPT_HANDLE hObject,
  LPCWSTR       pszProperty,
  PUCHAR        pbInput,
  ULONG         cbInput,
  ULONG         dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | BCRYPT_HANDLE | An algorithm / key / hash handle |
| pszProperty | <span class="sal sal-in">[in]</span> | LPCWSTR | Property name (table below) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Buffer holding the value to set |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Value size (bytes) — including \0 for a string |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

### Common properties

| Constant | Value | Where | Value form |
|---|---|---|---|
| `BCRYPT_CHAINING_MODE` | L"ChainingMode" | AES algorithm | Wide string: `BCRYPT_CHAIN_MODE_CBC` L"ChainingModeCBC" / `BCRYPT_CHAIN_MODE_GCM` L"ChainingModeGCM" / `BCRYPT_CHAIN_MODE_ECB` L"ChainingModeECB" / `BCRYPT_CHAIN_MODE_CFB` L"ChainingModeCFB" |
| `BCRYPT_OBJECT_LENGTH` | L"ObjectLength" | algorithm (read-only) | DWORD — key/hash object buffer size |
| `BCRYPT_KEY_LENGTH` | L"KeyLength" | key/algorithm | DWORD — key size in bits |
| `BCRYPT_BLOCK_LENGTH` | L"BlockLength" | algorithm | DWORD — block size (16 for AES) |
| `BCRYPT_HASH_LENGTH` | L"HashLength" | hash algorithm | DWORD — hash size (32 for SHA-256) |
| `BCRYPT_AUTH_TAG_LENGTH` | L"AuthTagLength" | GCM/CCM algorithm (read-only) | BCRYPT_AUTH_TAG_LENGTHS_STRUCT {dwMinLength, dwMaxLength, dwIncrement} |
| `BCRYPT_ALGORITHM_NAME` | L"AlgorithmName" | algorithm (read-only) | Wide string name |
| `BCRYPT_ECC_CURVE_NAME` | L"ECCCurveName" | ECC key (before finalize) | Wide string, e.g. BCRYPT_ECC_CURVE_NISTP256 L"nistP256" |
| `BCRYPT_SIGNATURE_LENGTH` | L"SignatureLength" | key (read-only) | DWORD — signature size |

## Values

**[pszProperty, dwFlags Values →](/gwapi/en/api/bcryptsetproperty/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hObject`** — handle of the object whose property is being set. Either an algorithm handle or a key handle works (BCRYPT_HANDLE is the generic type).
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_HANDLE` | Generic handle type referring to any BCrypt object (algorithm/key/hash) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `PUCHAR` | Address of a byte buffer — where raw data is passed (unsigned char*) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Check with `BCRYPT_SUCCESS(st)`, not GetLastError() |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, it errors |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Property set |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong property name/value, or set at the wrong time (e.g. changing the mode after creating the key) |
| 0xC00000BB STATUS_NOT_SUPPORTED | That object does not support this property |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);

    /* set AES to GCM mode — must be done before creating the key */
    st = BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
             (PUCHAR)BCRYPT_CHAIN_MODE_GCM,
             sizeof(BCRYPT_CHAIN_MODE_GCM), 0);
    printf("set GCM st=0x%08lx\n", st);

    /* calling BCryptGenerateSymmetricKey after this gives a GCM key */
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
