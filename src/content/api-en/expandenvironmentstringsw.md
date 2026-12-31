---
name: ExpandEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Replaces environment variables in text, such as %PATH% and %TEMP%,
  with their real values. The A version is ExpandEnvironmentStringsA.
why_use: >-
  Used to convert to the real path when a config file or a path given
  by the user is written with something like %APPDATA%.
related: [GetEnvironmentVariableW, SetEnvironmentVariableW, GetWindowsDirectoryW]
pitfalls:
  - "A variable that does not exist (such as %FOO%) is returned as-is; it is not an error. You have to check yourself whether it was replaced."
  - "If you expand untrusted text, the values inside %...% can leak. Be careful with user input."
keywords: [expand environment, ExpandEnvironmentStringsA, environment variable, "%path%"]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD ExpandEnvironmentStringsW(
  LPCWSTR lpSrc,
  LPWSTR  lpDst,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSrc | <span class="sal sal-in">[in]</span> | LPCWSTR | The original text containing `%VAR%` |
| lpDst | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | The buffer to receive the replaced text |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | The buffer size (characters) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | The normal maximum path length — for a long path, give a bigger buffer |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | This error if the buffer is insufficient |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must be terminated with `\0` |
| `LPWSTR` | The address of a buffer to put a Unicode string in. The API writes the text there — you must give a large enough buffer in advance |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |

## Return value

On success it returns the character count (including the terminating `\0`). If the buffer is too small it returns the needed size (including `\0`) — if that is bigger than `nSize`, take a bigger one and call again. On failure `0` + `GetLastError()`.

## Example

```c
WCHAR out[MAX_PATH];
DWORD n = ExpandEnvironmentStringsW(L"%TEMP%\\myapp.log",
                                    out, MAX_PATH);
if (n && n <= MAX_PATH)
    wprintf(L"%s\n", out);   /* for example C:\Users\...\Temp\myapp.log */
```
