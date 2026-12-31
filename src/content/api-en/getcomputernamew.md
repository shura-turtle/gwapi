---
name: GetComputerNameW
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Returns this machine's name (computer name). The A version is
  GetComputerNameA.
why_use: >-
  Used to record which machine a log came from, or to identify
  your machine on the network.
related: [GetUserNameW, GetWindowsDirectoryW]
pitfalls:
  - "This only gives the short NetBIOS name (at most 15 characters). If you want the full DNS name, use GetComputerNameExW."
  - "If the buffer is too small, it returns FALSE and puts the required size in nSize."
keywords: [computer name, GetComputerNameA, machine name, hostname]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetComputerNameW(
  LPWSTR  lpBuffer,
  LPDWORD nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the name |
| nSize | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On input, the buffer size (in characters, including the terminating `\0`); on output, the number of characters actually written (not counting `\0`) |

A buffer size of `MAX_COMPUTERNAME_LENGTH + 1` (16) is enough.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_COMPUTERNAME_LENGTH` | `0xF (15)` | Maximum computer name length (NetBIOS) |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value

`TRUE` on success. If the buffer is too small, `FALSE` + `ERROR_BUFFER_OVERFLOW` (111), with the required size (including `\0`) in `nSize`.

## Example

```c
WCHAR name[MAX_COMPUTERNAME_LENGTH + 1];
DWORD size = MAX_COMPUTERNAME_LENGTH + 1;
if (GetComputerNameW(name, &size))
    wprintf(L"computer: %s\n", name);
```
