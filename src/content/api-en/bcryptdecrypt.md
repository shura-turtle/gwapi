---
name: BCryptDecrypt
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Decrypts ciphertext with a key back into the original plaintext. The
  reverse of BCryptEncrypt.
why_use: >-
  To read back encrypted data. The key, mode, and IV must be exactly the
  same as when encrypting — if any differs, you get garbage, or a padding
  error.
related: [BCryptEncrypt, BCryptGenerateSymmetricKey, BCryptOpenAlgorithmProvider]
pitfalls:
  - "The API modifies the IV buffer in place. Pass a copy so the original IV is not destroyed."
  - "If BCRYPT_BLOCK_PADDING was used when encrypting, pass that flag when decrypting too, otherwise the padding bytes stay attached after the plaintext."
  - "A wrong key / IV / mode often raises STATUS_INVALID_PARAMETER (padding check failed) — that can be the sign of a wrong key."
  - "Use the two-call pattern: ask the output size first with a NULL output."
  - "The return is an NTSTATUS — check with BCRYPT_SUCCESS(status), not GetLastError()."
keywords: [bcrypt, aes decrypt, decryption, iv, padding, cbc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDecrypt(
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
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Handle of the key used to encrypt (or one built from the same key bytes) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | The ciphertext |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Ciphertext size |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | `NULL` for CBC/ECB. Auth info struct for GCM/CCM |
| pbIV | <span class="sal sal-inout">[in, out]</span> | PUCHAR | The IV from encryption — **pass a copy, the API modifies it** |
| cbIV | <span class="sal sal-in">[in]</span> | ULONG | IV size |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Buffer for the plaintext. `NULL` to ask the required size |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer size |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | Required / actual output size (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_BLOCK_PADDING` if padding was used |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/en/api/bcryptdecrypt/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hKey`** — handle of a registry key. Obtained from: RegOpenKeyExW / RegCreateKeyExW. Required access: only within the requested access such as KEY_READ/KEY_WRITE.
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
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **Struct** | A layout bundling related information. E.g. PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

Returns an `NTSTATUS`. `BCRYPT_SUCCESS(status)` (status >= 0) means success.

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer too small |
| 0xC000000D STATUS_INVALID_PARAMETER | Padding check failed — possibly a wrong key/IV |

## Example

```c
/* Decrypting already-encrypted ciphertext
   (assumes hKey, iv, pbCipher, cbCipher are ready) */
BYTE ivCopy[16];
DWORD cbOut = 0, cbDone = 0;
PUCHAR pbPlain = NULL;
NTSTATUS st;

memcpy(ivCopy, iv, sizeof(ivCopy)); /* IV copy — keep the original intact */

/* 1) ask the output size */
st = BCryptDecrypt(hKey, pbCipher, cbCipher, NULL,
         ivCopy, sizeof(ivCopy), NULL, 0, &cbOut,
         BCRYPT_BLOCK_PADDING);
if (!BCRYPT_SUCCESS(st)) { printf("size fail 0x%08lx\n", st); return 1; }
pbPlain = (PUCHAR)malloc(cbOut);

/* 2) actually decrypt */
memcpy(ivCopy, iv, sizeof(ivCopy));
st = BCryptDecrypt(hKey, pbCipher, cbCipher, NULL,
         ivCopy, sizeof(ivCopy), pbPlain, cbOut, &cbDone,
         BCRYPT_BLOCK_PADDING);
if (BCRYPT_SUCCESS(st))
    printf("plain: %.*s\n", (int)cbDone, pbPlain);
free(pbPlain);
```

## Malicious usage

**Attacker view** — **Technique — unpacking an encrypted payload (MITRE ATT&CK T1140: Deobfuscate/Decode Files or Information, T1027).** Malware often keeps its main code or next-stage payload encrypted and only unpacks it at run time with `BCryptDecrypt`. That way an antivirus scanning the file on disk never sees the real code inside. On the ransomware side, after payment the decryptor may also use this API to unlock files. The conceptual chain is: unpack the hidden data in memory, then execute that code.

**Defender view** — There is little suspicious on disk, but watch for new code appearing in memory, unusual DLL loads in Sysmon Event ID 7 (ImageLoad), and writes into other processes via Event ID 10 (ProcessAccess) together. An EDR memory scan is the best way to catch the decrypted payload.

Defense — enable behavior-based EDR with memory scanning, and run unknown binaries in a sandbox before allowing them.
