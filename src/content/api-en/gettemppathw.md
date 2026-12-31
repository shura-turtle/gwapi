---
name: GetTempPathW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Gets the temp folder path — normally the place
  C:\Users\<user>\AppData\Local\Temp\. Don't guess the path yourself; ask with this API.
why_use: >-
  When you need a place to put a temporary file. The temp location can differ
  from one user to another, so it shouldn't be hardcoded.
related: [GetTempFileNameW, CreateFileW, DeleteFileW]
pitfalls:
  - "The returned path already ends with a backslash (\\) — don't add another one."
  - "If the buffer is too small, it returns the size needed — you have to call again with that size."
keywords: [temp, tmp, folder, GetTempPathA]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetTempPathW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (number of WCHARs) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer the path is put back into |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | The usual maximum path length — give a bigger buffer for long paths |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | This error when the buffer isn't big enough |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |

## Return value

On success, the number of characters written (not counting the null terminator). If the buffer is too small, it returns the size needed — if the return value is bigger than the buffer, call again with a bigger one. On failure, 0 + `GetLastError()`.

## Example

```c
WCHAR buf[MAX_PATH];
DWORD n = GetTempPathW(MAX_PATH, buf);
if (n > 0 && n < MAX_PATH)
    printf("%ls\n", buf);   /* C:\\Users\\...\\Temp\\ */
```
