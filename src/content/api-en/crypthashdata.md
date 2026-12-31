---
name: CryptHashData
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  Feeds data into a hash object in the old CryptoAPI.
  You start with CryptCreateHash, add pieces of data with this, and take
  the hash value out with CryptGetHashParam(HP_HASHVAL).
  **Deprecated** — for new code, use BCrypt.
why_use: >-
  Hash work in old CAPI code. For new code, use the BCryptHash
  (all at once) or BCryptCreateHash + BCryptHashData path.
related: [CryptAcquireContextW, BCryptCreateHash, BCryptHash]
pitfalls:
  - "Deprecated API — use BCrypt in new code."
  - "This API does not give you the hash value directly — you take it out separately with CryptGetHashParam(hHash, HP_HASHVAL, ...)."
  - "After taking out HP_HASHVAL, you can no longer feed the hash object."
  - "If you want SHA-256, the provider must be PROV_RSA_AES and the algorithm CALG_SHA_256."
keywords: [cryptoapi, deprecated, hash, sha256, legacy, feed data]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptHashData(
  HCRYPTHASH  hHash,
  const BYTE *pbData,
  DWORD       dwDataLen,
  DWORD       dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | The hash handle obtained from CryptCreateHash |
| pbData | <span class="sal sal-in">[in]</span> | const BYTE* | The data to hash |
| dwDataLen | <span class="sal sal-in">[in]</span> | DWORD | The data size |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Must be `0` (reserved) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/en/api/crypthashdata/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hHash`** — a handle to an object. Where you get it: CryptCreateHash. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HCRYPTHASH` | A CryptoAPI (legacy) hash operation handle |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `int` | A 32-bit integer (can be negative) |
| `HCRYPTPROV` | A CryptoAPI provider handle |
| **Context** | All of a thread's CPU register values gathered together. Used to know/change where a thread is while it is stopped |

## Return value

On success `TRUE`, on failure `FALSE` (check with `GetLastError()`).

| Error | Meaning |
|---|---|
| ERROR_INVALID_HANDLE | The hash handle is not valid |
| NTE_BAD_HASH_STATE (0x8009000C) | The hash value has already been taken out / the state is not valid |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    HCRYPTHASH hHash = 0;
    BYTE hash[32];
    DWORD cbHash = sizeof(hash);
    const char *msg = "hello gwapi";

    CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                         CRYPT_VERIFYCONTEXT);
    if (!CryptCreateHash(hProv, CALG_SHA_256, 0, 0, &hHash))
        return 1;
    if (!CryptHashData(hHash, (const BYTE *)msg,
                       (DWORD)strlen(msg), 0))
        return 1;
    if (CryptGetHashParam(hHash, HP_HASHVAL, hash, &cbHash, 0)) {
        for (DWORD i = 0; i < cbHash; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    CryptDestroyHash(hHash);
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
