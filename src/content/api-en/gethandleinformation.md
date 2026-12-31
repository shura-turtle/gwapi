---
name: GetHandleInformation
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Reads a handle's flags — whether it can be inherited, and whether it is protected from closing.
why_use: >-
  To check that a change made with SetHandleInformation took effect, or to learn the state of a handle someone gave you.
related: [SetHandleInformation, DuplicateHandle, CloseHandle]
pitfalls:
  - "This only reports the flags — it does not say what type the handle is or how much access it has. For the type use GetFileType; for details, NtQueryObject (undocumented)."
  - "Calling it with an already-closed handle fails with ERROR_INVALID_HANDLE (6)."
keywords: [handle flag, inherit, check]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetHandleInformation(
  HANDLE  hObject,
  LPDWORD lpdwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | HANDLE | Handle to check |
| lpdwFlags | <span class="sal sal-out">[out]</span> | LPDWORD | Place where the resulting flags are written |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### HANDLE_FLAG_* values

| Name | Hex | Meaning |
|---|---|---|
| `HANDLE_FLAG_INHERIT` | `0x00000001` | A child process inherits this handle |
| `HANDLE_FLAG_PROTECT_FROM_CLOSE` | `0x00000002` | Calling CloseHandle raises an exception — protected so it cannot be closed |

| Error | Hex | Meaning |
|---|---|---|
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Invalid handle / already closed |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "use this one". Different types cannot be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPDWORD` | Address of a DWORD variable — so the API can write the result there |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

`TRUE` on success, with the flags in lpdwFlags. `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD flags = 0;
if (GetHandleInformation(hFile, &flags))
    printf("inherit=%d\n", (flags & HANDLE_FLAG_INHERIT) != 0);
```
