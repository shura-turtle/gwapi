---
name: FormatMessageW
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Converts an error code number into human-readable text.
  For example, 5 gives "Access is denied." The A version is
  FormatMessageA.
why_use: >-
  GetLastError() only gives a number. To show it to the user or write a log
  you need text — this API fetches the error text from Windows.
related: [GetLastError, SetLastError]
pitfalls:
  - "With FORMAT_MESSAGE_ALLOCATE_BUFFER, Windows allocates the buffer, and you must free it yourself with LocalFree() after use. Not freeing it is a memory leak."
  - "With ALLOCATE_BUFFER, cast lpBuffer to (LPWSTR*) and pass the address of the address. This is the most common place for mistakes."
  - "The resulting text often ends with a newline (\\r\\n). Printing it can produce an extra blank line."
keywords: [format message, FormatMessageA, error text, error message]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD FormatMessageW(
  DWORD   dwFlags,
  LPCVOID lpSource,
  DWORD   dwMessageId,
  DWORD   dwLanguageId,
  LPWSTR  lpBuffer,
  DWORD   nSize,
  va_list *Arguments
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | How to look it up. Normally `FORMAT_MESSAGE_FROM_SYSTEM \| FORMAT_MESSAGE_IGNORE_INSERTS`; add `FORMAT_MESSAGE_ALLOCATE_BUFFER` if you want Windows to allocate the buffer |
| lpSource | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCVOID | `NULL` when using `FROM_SYSTEM` |
| dwMessageId | <span class="sal sal-in">[in]</span> | DWORD | The error code number, normally from `GetLastError()` |
| dwLanguageId | <span class="sal sal-in">[in]</span> | DWORD | Language. `0` means the system's default language |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the text. With `ALLOCATE_BUFFER`, pass the address of the address, like `(LPWSTR)&buf` |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (in characters). With `ALLOCATE_BUFFER`, the minimum size, normally `0` |
| Arguments | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | va_list* | Values to fill into the text. `NULL` when using `IGNORE_INSERTS` |

## Values

**[dwFlags Values →](/gwapi/en/api/formatmessagew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not change it |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| **Pointer** | The address of a place in memory. Not the data itself, but where the data is. Like a sheet of paper with a house address — the paper is not the house |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated / overflows |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

Returns the number of characters copied (not counting the terminating `\0`). `0` + `GetLastError()` on failure — for example `ERROR_MR_MID_NOT_FOUND` (317) if the code does not exist in Windows.

## Example

```c
DWORD err = GetLastError();
LPWSTR msg = NULL;
DWORD n = FormatMessageW(
    FORMAT_MESSAGE_FROM_SYSTEM | FORMAT_MESSAGE_IGNORE_INSERTS |
    FORMAT_MESSAGE_ALLOCATE_BUFFER,
    NULL, err, 0, (LPWSTR)&msg, 0, NULL);
if (n) {
    wprintf(L"error %lu: %s", err, msg);
    LocalFree(msg);   /* free it because ALLOCATE_BUFFER was used */
}
```
