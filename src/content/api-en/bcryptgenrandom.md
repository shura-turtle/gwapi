---
name: BCryptGenRandom
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Generates cryptographically secure random bytes. Use this for new keys,
  IVs, salts, and tokens — rand() is predictable and must never be used for
  security work.
why_use: >-
  Guessing your own encryption key and IV makes them weak. These come from
  Windows' system random source, so they are effectively impossible to guess.
related: [BCryptOpenAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptEncrypt, CryptGenRandom]
pitfalls:
  - "The easiest path — pass a NULL algorithm handle with the BCRYPT_USE_SYSTEM_PREFERRED_RNG flag, and you don't even need to open a provider."
  - "Calling with a NULL handle and no flag fails. The flag is what makes it use the system RNG."
  - "Don't generate keys/IVs with rand() / srand(time()) — if the seed is guessed, the whole key is exposed."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, random, generate key, iv, salt, token, secure]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenRandom(
  BCRYPT_ALG_HANDLE hAlgorithm,
  PUCHAR            pbBuffer,
  ULONG             cbBuffer,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | BCRYPT_ALG_HANDLE | Handle of an RNG algorithm, or `NULL` to use the system RNG |
| pbBuffer | <span class="sal sal-out">[out]</span> | PUCHAR | Buffer to fill with random bytes |
| cbBuffer | <span class="sal sal-in">[in]</span> | ULONG | Number of bytes wanted |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | If the handle is `NULL`, `BCRYPT_USE_SYSTEM_PREFERRED_RNG` is mandatory |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptgenrandom/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hAlgorithm`** — handle of a crypto algorithm. Obtained from: BCryptOpenAlgorithmProvider. Required access: only within the access requested when opening it.
- **`dwFlags`** — handle of the object. Obtained from: the relevant create/open API. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `BCRYPT_ALG_HANDLE` | Handle of a BCrypt algorithm (AES/SHA256 etc.) — obtained from BCryptOpenAlgorithmProvider |
| `PUCHAR` | Address of a byte buffer — where raw data is passed |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs where Win32 uses DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS), negative = error. Not the same as a Win32 error code |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **Flags** | Options switched on/off one bit at a time. Combine with `\|` (OR), e.g. `GENERIC_READ \| GENERIC_WRITE` |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC000000D STATUS_INVALID_PARAMETER | NULL handle without the system RNG flag |
| 0xC0000008 STATUS_INVALID_HANDLE | Passed a handle of an algorithm that is not an RNG |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BYTE key[32]; /* new AES-256 key */
    BYTE iv[16];  /* new CBC IV */
    NTSTATUS st;

    st = BCryptGenRandom(NULL, key, sizeof(key),
             BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    if (!BCRYPT_SUCCESS(st)) { printf("fail 0x%08lx\n", st); return 1; }

    st = BCryptGenRandom(NULL, iv, sizeof(iv),
             BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    if (!BCRYPT_SUCCESS(st)) return 1;

    printf("key+iv ready\n");
    return 0;
}
```

## Malicious usage

**Attacker view** — **Technique — generating ransomware keys / IVs (a supporting step for MITRE ATT&CK T1486) and C2 session keys (T1573).** Because `BCryptGenRandom` produces high-quality random numbers, attackers take per-file ransomware keys and IVs, or session keys for C2 communication, from here. It is more reliable than writing their own random generator, and the code is shorter. Calling this API alone is not malicious — every browser and password manager uses it too. The danger only appears combined with the encryption that follows.

**Defender view** — There is no dedicated Windows event log for this API. In EDR API telemetry, watch for the pattern of `BCryptGenRandom` followed by `BCryptEncrypt` called repeatedly over many files. Mass Sysmon Event ID 11 (FileCreate) with extension changes is the practical signal.

Defense — don't try to block this API; instead detect the behavior of many files being encrypted, and protect your backups.
