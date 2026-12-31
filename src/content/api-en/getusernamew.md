---
name: GetUserNameW
dll: advapi32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Returns the name of the user currently running. The A version is GetUserNameA.
why_use: >-
  Used to show the user's name in a program, and to record in a log who is using it.
related: [GetComputerNameW, GetEnvironmentVariableW]
pitfalls:
  - "You only get the name, no domain. If you want the DOMAIN\\user form, use GetUserNameExW (secur32.dll)."
  - "If the thread is impersonating another user, it returns that user's name."
keywords: [user name, GetUserNameA, username]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserNameW(
  LPWSTR  lpBuffer,
  LPDWORD pcbBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the name |
| pcbBuffer | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On the way in, the buffer size (characters, including the terminating `\0`); on the way out, the number of characters in the name (including `\0`) |

A buffer size of `UNLEN + 1` (257, in `lmcons.h`) is enough.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `UNLEN` | `0x102 (258)` | Maximum user name length |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| `LPDWORD` | The address of a DWORD variable — for the API to write the answer number there |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |

## Return value

`TRUE` on success. If the buffer is too small, `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122), with the size needed in `pcbBuffer`.

## Example

```c
WCHAR name[257];
DWORD size = 257;
if (GetUserNameW(name, &size))
    wprintf(L"user: %s\n", name);
```
