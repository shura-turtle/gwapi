---
name: GetSystemDirectoryW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the path of Windows' system folder, normally
  C:\Windows\\System32. The system DLLs are in there.
  The A version is GetSystemDirectoryA.
why_use: >-
  Used to look for system DLLs/files. Asking the API instead of
  writing the path as a constant is the right way.
related: [GetWindowsDirectoryW, LoadLibraryW]
pitfalls:
  - "If a 32-bit program runs on 64-bit Windows, it returns the SysWOW64 path, not System32 (WOW64 redirection). If you want the real System32, you need to know the Sysnative alias."
keywords: [system directory, GetSystemDirectoryA, system32, syswow64, path]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetSystemDirectoryW(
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
| `MAX_PATH` | `0x104 (260)` | The usual maximum path length — give a bigger buffer for long paths |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | This error when the buffer isn't big enough |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| `UINT` | A 32-bit unsigned integer |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |

## Return value

On success, returns the number of characters in the path (not counting the terminating `\0`). If the buffer is too small, it returns the size needed (including `\0`) — if that value is bigger than `uSize`, take a bigger buffer and call again. On failure, `0` + `GetLastError()`.

## Example

```c
WCHAR dir[MAX_PATH];
UINT n = GetSystemDirectoryW(dir, MAX_PATH);
if (n && n < MAX_PATH)
    wprintf(L"system dir: %s\n", dir);
```
