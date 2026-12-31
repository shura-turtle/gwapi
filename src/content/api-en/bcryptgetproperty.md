---
name: BCryptGetProperty
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Reads a property value of a BCrypt object. Most commonly used to ask the key object buffer size (BCRYPT_OBJECT_LENGTH)."
why_use: "To know how much space to allocate for the object buffer before calling BCryptGenerateSymmetricKey / BCryptCreateHash, to check GCM tag sizes, and so on."
related: ["BCryptSetProperty", "BCryptGenerateSymmetricKey", "BCryptCreateHash"]
pitfalls:
  - "pcbResult returns the size actually written — if it doesn't match the buffer size, don't trust the value."
  - "For a string property (BCRYPT_ALGORITHM_NAME), a too-small buffer fails with STATUS_BUFFER_TOO_SMALL and pcbResult holds the required size."
  - "BCRYPT_AUTH_TAG_LENGTH is not a single DWORD — a whole BCRYPT_AUTH_TAG_LENGTHS_STRUCT comes back."
  - "Don't guess the object length for your buffer — it can change by Windows version / provider. Always ask with this API."
keywords: ["bcrypt", "get property", "object length", "buffer size", "auth tag length"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGetProperty(
  BCRYPT_HANDLE hObject,
  LPCWSTR       pszProperty,
  PUCHAR        pbOutput,
  ULONG         cbOutput,
  ULONG        *pcbResult,
  ULONG         dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | BCRYPT_HANDLE | Algorithm / key / hash handle |
| pszProperty | <span class="sal sal-in">[in]</span> | LPCWSTR | Property name (same table as the BCryptSetProperty page) |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer for the value |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Size actually written / required (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Normally `0` |

## Values

**[pszProperty, dwFlags Values →](/gwapi/en/api/bcryptgetproperty/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hObject`** — handle of the object whose property is being read.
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
| `Struct` | A layout bundling related information. Each field has its own meaning |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(st)` (st >= 0) means success. Don't use `GetLastError()` — BCrypt does not set it.

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Value obtained |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer too small — pcbResult holds the required size |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong property name / not present on this object |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    DWORD cbObj = 0, cbBlock = 0, cbData = 0;
    BCRYPT_AUTH_TAG_LENGTHS_STRUCT tagLen = {0};

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_GCM, sizeof(BCRYPT_CHAIN_MODE_GCM), 0);

    /* key object buffer size (for GenerateSymmetricKey) */
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    /* block size — 16 for AES */
    BCryptGetProperty(hAlg, BCRYPT_BLOCK_LENGTH,
        (PUCHAR)&cbBlock, sizeof(cbBlock), &cbData, 0);
    /* GCM tag size range */
    BCryptGetProperty(hAlg, BCRYPT_AUTH_TAG_LENGTH,
        (PUCHAR)&tagLen, sizeof(tagLen), &cbData, 0);

    printf("object=%lu block=%lu tag min=%lu max=%lu\n",
           cbObj, cbBlock, tagLen.dwMinLength, tagLen.dwMaxLength);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
