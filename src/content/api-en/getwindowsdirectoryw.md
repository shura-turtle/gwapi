---
name: GetWindowsDirectoryW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the path of the folder Windows is installed in, normally C:\Windows.
  The A version is GetWindowsDirectoryA.
why_use: >-
  Use it to find files inside the Windows folder. Asking this API
  instead of hard-coding C:\Windows is the right approach — Windows may
  be on a different drive/folder.
related: [GetSystemDirectoryW, ExpandEnvironmentStringsW]
pitfalls:
  - "Do not store your program's data/config in the Windows folder. The user's AppData folder is the right place."
keywords: [windows directory, GetWindowsDirectoryA, windows folder, path]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetWindowsDirectoryW(
  LPWSTR lpBuffer,
  UINT   uSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the path |
| uSize | <span class="sal sal-in">[in]</span> | UINT | Buffer size (in characters) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | Usual maximum path length — give a bigger buffer for long paths |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | This error if the buffer is too small |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `UINT` | 32-bit unsigned integer |
| **Buffer** | A region of memory for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value

On success it returns the number of characters in the path (excluding the terminating `\0`). If the buffer is too small it returns the required size (including `\0`) — if that value is larger than `uSize`, get a bigger buffer and call again. On failure, `0` + `GetLastError()`.

## Example

```c
WCHAR dir[MAX_PATH];
UINT n = GetWindowsDirectoryW(dir, MAX_PATH);
if (n && n < MAX_PATH)
    wprintf(L"windows dir: %s\n", dir);
```
