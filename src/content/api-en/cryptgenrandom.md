---
name: CryptGenRandom
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  Generates secure random bytes with the old CryptoAPI.
  **Deprecated** — for new code, use BCryptGenRandom.
why_use: >-
  For generating a key/IV/salt in old CAPI code. If you are writing
  something new, BCryptGenRandom (NULL handle +
  BCRYPT_USE_SYSTEM_PREFERRED_RNG), which needs no provider context
  opened, is easier.
related: [CryptAcquireContextW, BCryptGenRandom]
pitfalls:
  - "Deprecated API — use BCryptGenRandom in new code."
  - "You must first open a context with CryptAcquireContextW (CRYPT_VERIFYCONTEXT is fine)."
  - "Do not substitute rand() — predictable randomness in security work is a danger."
keywords: [cryptoapi, deprecated, random, legacy]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptGenRandom(
  HCRYPTPROV hProv,
  DWORD      dwLen,
  BYTE      *pbBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProv | <span class="sal sal-in">[in]</span> | HCRYPTPROV | The context obtained from CryptAcquireContextW |
| dwLen | <span class="sal sal-in">[in]</span> | DWORD | The number of bytes you want |
| pbBuffer | <span class="sal sal-out">[out]</span> | BYTE* | The buffer to put the random bytes in |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### dwFlags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | No flag — generate normal random bytes |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hProv`** — a handle to an object. Where you get it: CryptAcquireContextW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HCRYPTPROV` | A CryptoAPI provider handle |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `int` | A 32-bit integer (can be negative) |
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |
| **Context** | All of a thread's CPU register values gathered together. Used to know/change where a thread is while it is stopped |

## Return value

On success `TRUE`, on failure `FALSE` (check with `GetLastError()`).

| Error | Meaning |
|---|---|
| ERROR_INVALID_HANDLE | The context handle is not valid |
| NTE_FAIL (0x80090020) | An internal provider failure |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    BYTE buf[32];

    if (!CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                              CRYPT_VERIFYCONTEXT))
        return 1;
    if (CryptGenRandom(hProv, sizeof(buf), buf))
        printf("random ok\n");
    else
        printf("fail: 0x%08lx\n", GetLastError());
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
