---
name: CryptDecrypt
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  Decrypts ciphertext with the old CryptoAPI. Just like encrypting, the
  plaintext reappears in place in the buffer.
  **Deprecated** — for new code, use BCryptDecrypt.
why_use: >-
  The decrypt part of old CAPI code. The key/mode/IV must be the same as
  when encrypting.
related: [CryptEncrypt, CryptAcquireContextW, BCryptDecrypt]
pitfalls:
  - "Deprecated API — use BCryptDecrypt in new code."
  - "Only when you set Final = TRUE on the last part does it remove the padding. Without it, the padding bytes will still be attached."
  - "With the wrong key/IV/mode you often get NTE_BAD_DATA (the padding check fails)."
  - "pdwDataLen is IN/OUT — on input the ciphertext size, on output you get the plaintext size back."
keywords: [cryptoapi, deprecated, decrypt, in-place, legacy]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptDecrypt(
  HCRYPTKEY  hKey,
  HCRYPTHASH hHash,
  BOOL       Final,
  DWORD      dwFlags,
  BYTE      *pbData,
  DWORD     *pdwDataLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | HCRYPTKEY | The handle of the key used when encrypting |
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | Only include it if you want to hash at the same time; normally `0` |
| Final | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` for the last part (padding will be removed) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0` |
| pbData | <span class="sal sal-inout">[in, out]</span> | BYTE* | The buffer holding the ciphertext — it becomes plaintext right here |
| pdwDataLen | <span class="sal sal-inout">[in, out]</span> | DWORD* | On input the ciphertext size, on output the plaintext size (IN/OUT) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/en/api/cryptdecrypt/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hKey`** — a registry key handle. Where you get it: RegOpenKeyExW / RegCreateKeyExW. Access needed: only within the requested access, such as KEY_READ/KEY_WRITE.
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
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |

## Return value

On success `TRUE`, on failure `FALSE` (check with `GetLastError()`).

| Error | Meaning |
|---|---|
| NTE_BAD_DATA (0x80090005) | The padding check failed — the key/IV may be wrong |
| NTE_BAD_KEY (0x80090003) | The key handle is not valid |
| NTE_BAD_LEN (0x80090004) | The data size is not a multiple of the block size |

## Example

```c
/* assume hKey and buf/cbData (the ciphertext) are already ready */
if (CryptDecrypt(hKey, 0, TRUE, 0, buf, &cbData)) {
    printf("plain: %.*s\n", (int)cbData, buf);
} else {
    printf("fail: 0x%08lx\n", GetLastError());
}
```


## Malicious usage

**Attacker view** — **Technique — Opening an encrypted payload / config (MITRE ATT&CK T1140, T1027).** Malware often keeps its C2 address, config, or next-stage code encrypted, and opens it back up in memory with `CryptDecrypt` only when needed. That is why just searching the file's strings often does not reveal the C2 domain. Ransomware decryptors can also use this CAPI path.

**Defender view** — The API itself has no log, so you have to watch the consequences — after decrypting, connecting to an unknown server with Sysmon Event ID 3 (NetworkConnect), loading an unusual module with Event ID 7 (ImageLoad), or new executable code appearing in memory. EDR memory scanning and sandbox dynamic analysis are the most effective.

Defense — Do not trust static scanning alone; combine it with behavior-based EDR and sandbox examination.
