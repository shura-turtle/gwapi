---
name: BCryptEncrypt
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Encrypts plaintext with a key and produces ciphertext. Used for symmetric
  algorithms such as AES.
why_use: >-
  The main API for keeping data secret. It is normally called with the
  two-call pattern that asks the output size first (NULL output on the first
  call).
related: [BCryptDecrypt, BCryptGenerateSymmetricKey, BCryptOpenAlgorithmProvider, BCryptGenRandom]
pitfalls:
  - "The API modifies the IV buffer in place. Decryption needs the original IV, so copy the IV before calling and keep that copy."
  - "Don't guess the output size — call first with a NULL output, take the size from pcbResult, allocate the buffer, then make the real second call."
  - "For a block cipher (AES-CBC), the BCRYPT_BLOCK_PADDING flag lets the last block be incomplete. Without it, the input must be a multiple of the block size (16)."
  - "Set the mode on the algorithm with BCRYPT_CHAINING_MODE before creating the key. The default ECB leaks patterns and should not be used."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, aes encrypt, encryption, iv, padding, cbc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptEncrypt(
  BCRYPT_KEY_HANDLE hKey,
  PUCHAR            pbInput,
  ULONG             cbInput,
  VOID             *pPaddingInfo,
  PUCHAR            pbIV,
  ULONG             cbIV,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Handle of the key from BCryptGenerateSymmetricKey |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Plaintext to encrypt |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Plaintext size (bytes) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | `NULL` for CBC/ECB. BCRYPT_AUTHENTICATED_CIPHER_MODE_INFO struct for GCM/CCM |
| pbIV | <span class="sal sal-inout">[in, out]</span> | PUCHAR | IV (16 bytes for CBC). **The API modifies this buffer** — pass a copy |
| cbIV | <span class="sal sal-in">[in]</span> | ULONG | IV size |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer for the ciphertext. `NULL` to ask the required size |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Required / actual output size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Pass `BCRYPT_BLOCK_PADDING` to add padding |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptencrypt/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of a registry key. Obtained from: BCryptGenerateSymmetricKey. Required access: only within the requested access such as KEY_READ/KEY_WRITE.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_KEY_HANDLE` | Handle of a BCrypt key — obtained from BCryptGenerateSymmetricKey etc. |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **Struct** | A layout bundling related information. E.g. PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer too small — pcbResult holds the required size |
| 0xC000000D STATUS_INVALID_PARAMETER | Wrong IV size, or input not a multiple of the block size without padding |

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
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE secret[32] = {0};
    BYTE iv[16] = {0};          /* in real use, generate randomly and store it */
    BYTE ivCopy[16];
    const char *msg = "hello gwapi";
    DWORD cbObj = 0, cbData = 0, cbOut = 0, cbDone = 0;
    PUCHAR pbObj = NULL, pbOut = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_CBC, sizeof(BCRYPT_CHAIN_MODE_CBC), 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);
    st = BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
             secret, sizeof(secret), 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    memcpy(ivCopy, iv, sizeof(iv)); /* use a copy so the IV isn't destroyed */

    /* 1) ask the output size */
    st = BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
             ivCopy, sizeof(ivCopy), NULL, 0, &cbOut,
             BCRYPT_BLOCK_PADDING);
    if (!BCRYPT_SUCCESS(st)) return 1;
    pbOut = (PUCHAR)malloc(cbOut);

    /* 2) actually encrypt (fresh IV copy) */
    memcpy(ivCopy, iv, sizeof(iv));
    st = BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
             ivCopy, sizeof(ivCopy), pbOut, cbOut, &cbDone,
             BCRYPT_BLOCK_PADDING);
    printf("cipher %lu bytes, st=0x%08lx\n", cbDone, st);

    free(pbOut);
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```

## Malicious usage

**Attacker view** — **Technique — ransomware encryption (MITRE ATT&CK T1486: Data Encrypted for Impact) and protecting payload / C2 data (T1027, T1573).** Because `BCryptEncrypt` is Windows' legitimate CNG crypto API, ransomware often uses it to encrypt files instead of writing its own crypto. The conceptual chain: generate a random key, read document files one by one, encrypt them and save with a changed extension, wrap the key with the attacker's public key, and leave a ransom note. Another variant is malware hiding its config or the data it sends to its C2 with this API.

**Defender view** — The API itself produces no log, but the effect is obvious — many new files in a short time in Sysmon Event ID 11 (FileCreate), extensions changing one after another, file entropy rising, often together with shadow copy deletion. With an EDR, API telemetry can catch a process calling `BCryptEncrypt` repeatedly over many files.

Defense — keep offline / immutable backups and test restoring them, and alert on a process rewriting many files in a short time.
