---
name: CryptBinaryToStringW
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows XP+
summary: "Converts binary bytes into Base64 / hex text (encode). Used to store/send/show a key/signature/hash as text."
why_use: "To put bytes into JSON/config/a text file, or to show a hash as hex. To decode it back, use CryptStringToBinaryW."
related: ["CryptStringToBinaryW", "BCryptExportKey"]
pitfalls:
  - "This is only **encoding**, not encryption — anyone can decode Base64 back. Just Base64-encoding a secret does not make it safe."
  - "Ask for the output size first — call with pszString = NULL and take the character count (including the terminating \\0) from pcchString."
  - "Default Base64 breaks lines at 64 characters and inserts CRLF. If you want a single line, add CRYPT_STRING_NOCRLF (0x40000000)."
  - "If you want PEM form, use CRYPT_STRING_BASE64HEADER — but be aware the BEGIN/END text will be the generic -----BEGIN CERTIFICATE-----."
keywords: ["base64 encode", "hex encode", "pem", "cryptbinarytostring", "encoding"]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptBinaryToStringW(
  const BYTE *pbBinary,
  DWORD       cbBinary,
  DWORD       dwFlags,
  LPWSTR      pszString,
  DWORD      *pcchString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pbBinary | <span class="sal sal-in">[in]</span> | const BYTE* | The bytes to encode |
| cbBinary | <span class="sal sal-in">[in]</span> | DWORD | The size in bytes |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | The form you want (table below) |
| pszString | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | The buffer to put the text in. `NULL` if you want to ask the size |
| pcchString | <span class="sal sal-inout">[in, out]</span> | DWORD* | On input, the buffer size in characters; on output, the needed/received character count (including \0) (IN/OUT) |

### dwFlags forms

| Constant | Value | Form |
|---|---|---|
| `CRYPT_STRING_BASE64` | 0x00000001 | Base64 (line break every 64 characters) |
| `CRYPT_STRING_BASE64 \| CRYPT_STRING_NOCRLF` | 0x40000001 | Base64 on a single line |
| `CRYPT_STRING_BASE64HEADER` | 0x00000000 | With PEM header/footer included |
| `CRYPT_STRING_HEX` | 0x00000004 | Hex (space-separated) |
| `CRYPT_STRING_HEXRAW` | 0x0000000C | Raw hex run together (commonly used to show hashes) |
| `CRYPT_STRING_NOCR` | 0x80000000 | No CR, LF only |

## Values

**[dwFlags Values →](/gwapi/en/api/cryptbinarytostringw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- This API has no handle — it only deals with byte buffers and text.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the number is the same, a different type will not work.
- When you are done, close it with the relevant API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Do not close it with CloseHandle. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `LPWSTR` | The address of a buffer to put a Unicode string in (writable) |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure (check with GetLastError()) |
| `Base64` | An encoding that shows binary data using only the characters A-Z a-z 0-9 + / =. **It is not encryption** — anyone can decode it back |
| `Buffer` | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, you get an error |
| `NULL` | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |
| `const BYTE*` | The address of a byte buffer given for reading only |

## Return value

Returns `TRUE` on success, `FALSE` on failure. On failure, check the reason with `GetLastError()`.

| Code | Meaning |
|---|---|
| TRUE | Encoding done — pcchString holds the character count (including \0) |
| FALSE + ERROR_MORE_DATA (234) | The buffer is too small — pcchString holds the size needed |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    const char *msg = "hello gwapi";
    DWORD cchString = 0;
    LPWSTR pszString = NULL;

    /* 1) ask how many characters are needed */
    CryptBinaryToStringW((const BYTE *)msg, (DWORD)strlen(msg),
        CRYPT_STRING_BASE64 | CRYPT_STRING_NOCRLF, NULL, &cchString);
    pszString = (LPWSTR)malloc(cchString * sizeof(WCHAR));

    /* 2) actually encode */
    if (CryptBinaryToStringW((const BYTE *)msg, (DWORD)strlen(msg),
            CRYPT_STRING_BASE64 | CRYPT_STRING_NOCRLF,
            pszString, &cchString))
        printf("base64: %ls\n", pszString);   /* aGVsbG8gZ3dhcGk= */

    free(pszString);
    return 0;
}
```
