---
name: CryptStringToBinaryW
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows XP+
summary: "Converts Base64 / hex text back into the original binary bytes (decode). Used to turn PEM certificate text into bytes."
why_use: "A key/certificate/signature received as Base64 has to be decoded back into bytes to actually use it. There is no need to write your own decoder."
related: ["CryptBinaryToStringW", "BCryptImportKeyPair"]
pitfalls:
  - "This is only **encoding**, not encryption — anyone can decode Base64 text back. If you want secrecy, you have to encrypt."
  - "Ask for the output size first — call with pbBinary = NULL and take the size from pcbBinary (two-call)."
  - "With cchString = 0, the string is assumed to be terminated with \\0. If you know the length, giving it exactly is safer."
  - "For PEM form (-----BEGIN ...-----) use CRYPT_STRING_BASE64HEADER. For plain Base64 with no header, CRYPT_STRING_BASE64. Choosing wrong makes the decode fail."
  - "pdwSkip / pdwFlags can be given as NULL if you do not need them."
keywords: ["base64 decode", "hex decode", "pem", "cryptstringtobinary", "encoding"]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptStringToBinaryW(
  LPCWSTR  pszString,
  DWORD    cchString,
  DWORD    dwFlags,
  BYTE    *pbBinary,
  DWORD   *pcbBinary,
  DWORD   *pdwSkip,
  DWORD   *pdwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pszString | <span class="sal sal-in">[in]</span> | LPCWSTR | The text to decode (wide) |
| cchString | <span class="sal sal-in">[in]</span> | DWORD | The text length (character count). `0` means up to \0 |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | The text form (table below) |
| pbBinary | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | BYTE* | The buffer to put the bytes in. `NULL` if you want to ask the size |
| pcbBinary | <span class="sal sal-inout">[in, out]</span> | DWORD* | On input the buffer size, on output the needed/received size (IN/OUT) |
| pdwSkip | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | DWORD* | The number of header characters skipped (`NULL` if not needed) |
| pdwFlags | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | DWORD* | The form actually used (`NULL` if not needed) |

### dwFlags forms

| Constant | Value | Form |
|---|---|---|
| `CRYPT_STRING_BASE64HEADER` | 0x00000000 | PEM — the Base64 between -----BEGIN ...----- and -----END ...----- |
| `CRYPT_STRING_BASE64` | 0x00000001 | Plain Base64 with no header |
| `CRYPT_STRING_HEX` | 0x00000004 | Hex text (for example "DEADBEEF") |
| `CRYPT_STRING_HEXRAW` | 0x0000000C | Raw hex (no spaces) |
| `CRYPT_STRING_BASE64_ANY` | 0x00000006 | Automatically tries it whether or not there is a header |
| `CRYPT_STRING_ANY` | 0x00000007 | Tries every Base64 form |

## Values

**[dwFlags Values →](/gwapi/en/api/cryptstringtobinaryw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- This API has no handle — it only deals with text and byte buffers.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number is the same, a different type will not work.
- When you are done, close it with the relevant API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close it with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must be terminated with `\0` |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure (check with GetLastError()) |
| `Base64` | An encoding that shows binary data using only the characters A-Z a-z 0-9 + / =. **It is not encryption** — anyone can decode it back |
| `Buffer` | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, you get an error |
| `NULL` | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |
| `BYTE*` | The address of a byte buffer |

## Return value

Returns `TRUE` on success, `FALSE` on failure. On failure, check the reason with `GetLastError()`.

| Code | Meaning |
|---|---|
| TRUE | Decoding done — pcbBinary holds the byte size |
| FALSE + ERROR_MORE_DATA (234) | The buffer is too small — pcbBinary holds the size needed |
| FALSE + ERROR_INVALID_DATA (13) | The text form is wrong (not Base64, etc.) |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    const WCHAR *b64 = L"aGVsbG8gZ3dhcGk=";   /* "hello gwapi" */
    DWORD cbBinary = 0;
    BYTE *pbBinary = NULL;

    /* 1) ask for the needed byte size */
    if (!CryptStringToBinaryW(b64, 0, CRYPT_STRING_BASE64,
                              NULL, &cbBinary, NULL, NULL))
        return 1;
    pbBinary = (BYTE *)malloc(cbBinary + 1);

    /* 2) actually decode */
    if (CryptStringToBinaryW(b64, 0, CRYPT_STRING_BASE64,
                             pbBinary, &cbBinary, NULL, NULL)) {
        pbBinary[cbBinary] = 0;
        printf("decoded %lu bytes: %s\n", cbBinary, pbBinary);
    }

    free(pbBinary);
    return 0;
}
```
