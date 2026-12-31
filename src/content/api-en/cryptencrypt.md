---
name: CryptEncrypt
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  Encrypts data with the old CryptoAPI. It transforms it in place in the
  buffer — ciphertext takes the place of the plaintext.
  **Deprecated** — for new code, use BCryptEncrypt.
why_use: >-
  When maintaining old CAPI code. For new code, the BCrypt path lets you
  control mode/IV/padding more clearly.
related: [CryptDecrypt, CryptAcquireContextW, BCryptEncrypt]
pitfalls:
  - "Deprecated API — use BCryptEncrypt in new code."
  - "It works in place — the buffer must have extra room for padding too. To find the size, call first with pbData = NULL and take the needed size from pdwDataLen."
  - "For the last part you must set Final = TRUE — only then does it add padding. When working in parts, use FALSE for the middle parts."
  - "The mode/IV must be set on the key in advance with CryptSetKeyParam (KP_MODE / KP_IV)."
keywords: [cryptoapi, deprecated, encrypt, in-place, legacy]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptEncrypt(
  HCRYPTKEY  hKey,
  HCRYPTHASH hHash,
  BOOL       Final,
  DWORD      dwFlags,
  BYTE      *pbData,
  DWORD     *pdwDataLen,
  DWORD      dwBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | HCRYPTKEY | The key handle obtained from CryptGenKey / CryptImportKey |
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | Only include it if you want to hash at the same time; normally `0` |
| Final | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` for the last part (padding will be added) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |
| pbData | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | BYTE* | The buffer holding the plaintext — it becomes ciphertext right here. `NULL` if you want to ask the size |
| pdwDataLen | <span class="sal sal-inout">[in, out]</span> | DWORD* | On input the plaintext size, on output the ciphertext size (IN/OUT) |
| dwBufLen | <span class="sal sal-in">[in]</span> | DWORD | The total buffer size (including room for padding) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/en/api/cryptencrypt/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hKey`** — a registry key handle. Where you get it: CryptImportKey. Access needed: only within the requested access, such as KEY_READ/KEY_WRITE.
- **`hHash`** — a handle to an object. Where you get it: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HCRYPTKEY` | A CryptoAPI (legacy) key handle |
| `HCRYPTHASH` | A CryptoAPI (legacy) hash operation handle |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `int` | A 32-bit integer (can be negative) |
| `HCRYPTPROV` | A CryptoAPI provider handle |
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |
| **Context** | All of a thread's CPU register values gathered together. Used to know/change where a thread is while it is stopped |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

On success `TRUE`, on failure `FALSE` (check with `GetLastError()`).

| Error | Meaning |
|---|---|
| ERROR_MORE_DATA (234) | The buffer is too small — pdwDataLen holds the size needed |
| NTE_BAD_KEY (0x80090003) | The key handle is not valid |
| NTE_BAD_LEN (0x80090004) | With Final = FALSE, the data is not a multiple of the block size |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    HCRYPTKEY hKey = 0;
    BYTE buf[64];
    DWORD cbData, cbNeed;

    CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                         CRYPT_VERIFYCONTEXT);
    if (!CryptGenKey(hProv, CALG_AES_256, CRYPT_EXPORTABLE, &hKey))
        return 1;

    memcpy(buf, "hello gwapi", 11);
    cbData = 11;

    /* ask for the needed size, including padding, first */
    cbNeed = cbData;
    CryptEncrypt(hKey, 0, TRUE, 0, NULL, &cbNeed, 0);
    printf("need %lu bytes, buffer %zu\n", cbNeed, sizeof(buf));

    if (CryptEncrypt(hKey, 0, TRUE, 0, buf, &cbData, sizeof(buf)))
        printf("cipher %lu bytes\n", cbData);
    else
        printf("fail: 0x%08lx\n", GetLastError());

    CryptDestroyKey(hKey);
    CryptReleaseContext(hProv, 0);
    return 0;
}
```


## Malicious usage

**Attacker view** — **Technique — Ransomware encryption (MITRE ATT&CK T1486) and hiding data (T1027).** `CryptEncrypt` is the old CryptoAPI (CAPI) encrypt function, and old malware and some ransomware variants still keep using it. The conceptual chain is the same as with BCrypt — generate a key, read the victim's files, encrypt them, delete or overwrite the originals, and drop a ransom note. Using CAPI may mean the sample is old, or that it was chosen for compatibility.

**Defender view** — An explosion of file rewrites with Sysmon Event ID 11 (FileCreate), new extensions, many high-entropy files appearing, and shadow copy deletion seen together with it. In an EDR you can watch for a process calling CAPI encrypt repeatedly over many files.

Defense — Keep tested offline backups and alert on a process that rewrites many files quickly.
