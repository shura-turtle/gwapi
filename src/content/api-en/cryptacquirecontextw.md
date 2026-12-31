---
name: CryptAcquireContextW
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  The entrance to the old CryptoAPI (CAPI) — connects to a cryptographic
  provider and obtains a context handle. A stored set of keys, called a
  key container, is also opened from here.
  **Deprecated** — for new code, use BCrypt (bcrypt.dll).
why_use: >-
  You tend to meet it when maintaining old programs, or in work connected
  with the certificate store.
  If you are writing something new, start from BCryptOpenAlgorithmProvider.
related: [CryptGenRandom, CryptHashData, CryptEncrypt, CryptDecrypt, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Deprecated API — Microsoft recommends using BCrypt / NCrypt in new code."
  - "For short-lived work such as hashing/random, include the CRYPT_VERIFYCONTEXT flag and open it without a container name — there is no need to store keys."
  - "If opening with a container name fails with NTE_BAD_KEYSET, the container does not exist yet — call again with the CRYPT_NEWKEYSET flag to create a new one."
  - "When you are done, release it with CryptReleaseContext."
keywords: [cryptoapi, capi, deprecated, legacy, provider, key container, context]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptAcquireContextW(
  HCRYPTPROV *phProv,
  LPCWSTR     szContainer,
  LPCWSTR     szProvider,
  DWORD       dwProvType,
  DWORD       dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phProv | <span class="sal sal-out">[out]</span> | HCRYPTPROV* | The handle of the context you will receive (OUT) |
| szContainer | <span class="sal sal-in">[in]</span> | LPCWSTR | The key container name. `NULL` for short-lived use |
| szProvider | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The provider name (for example `MS_ENH_RSA_AES_PROV_W`). `NULL` means the default |
| dwProvType | <span class="sal sal-in">[in]</span> | DWORD | The provider type — `PROV_RSA_AES` if you want AES |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CRYPT_VERIFYCONTEXT` (nothing to store), `CRYPT_NEWKEYSET` (create a new container), and so on |

## Values

**[dwProvType (PROV_*), dwFlags (CRYPT_*) Values →](/gwapi/en/api/cryptacquirecontextw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`phProv`** — a handle to an object. Where you get it: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HCRYPTPROV` | A CryptoAPI provider handle |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must be terminated with `\0` |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS), a negative number = error. Not the same as a Win32 error code |
| `int` | A 32-bit integer (can be negative) |
| **Context** | All of a thread's CPU register values gathered together. Used to know/change where a thread is while it is stopped |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

On success `TRUE`, on failure `FALSE` — look at the reason with `GetLastError()` (not an NTSTATUS like BCrypt).

| Error | Meaning |
|---|---|
| NTE_BAD_KEYSET (0x80090016) | The container does not exist / access denied — try again with `CRYPT_NEWKEYSET` |
| NTE_KEYSET_NOT_DEF (0x80090019) | The provider type does not exist |
| NTE_PROV_TYPE_NOT_DEF (0x80090017) | dwProvType is wrong |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;

    /* for short-lived use — no container needed */
    if (!CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                              CRYPT_VERIFYCONTEXT)) {
        printf("fail: 0x%08lx\n", GetLastError());
        return 1;
    }
    /* ... CryptGenRandom / CryptCreateHash and so on ... */
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
