---
name: SetHandleInformation
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Modifies a handle's flags — whether a child process inherits it, or whether it is protected from being closed.
why_use: >-
  When creating a child process, handles that are inherited unnecessarily can cause problems such as files that cannot be closed or pipes that never break. Used to clear INHERIT on handles you do not want to pass on.
related: [GetHandleInformation, DuplicateHandle, CreateProcessW, CloseHandle]
pitfalls:
  - "Put only the flag bits you want to change in dwMask, and the desired values in dwFlags. Bits not in the mask do not change."
  - "Calling CloseHandle on a handle with PROTECT_FROM_CLOSE set can crash the program (exception). Use it only to protect yourself."
  - "Cannot be used with a pseudo-handle (GetCurrentProcess)."
keywords: [inherit, inheritance, handle flag, child process]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetHandleInformation(
  HANDLE hObject,
  DWORD  dwMask,
  DWORD  dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | HANDLE | The handle to modify |
| dwMask | <span class="sal sal-in">[in]</span> | DWORD | Which flags to modify (bit mask) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | New values for those flags (on/off) |

## Values

All values used on this page are collected here — no need to look elsewhere.

### HANDLE_FLAG_* values

| Name | Hex | Meaning |
|---|---|---|
| `HANDLE_FLAG_INHERIT` | `0x00000001` | A child process inherits this handle |
| `HANDLE_FLAG_PROTECT_FROM_CLOSE` | `0x00000002` | Calling CloseHandle raises an exception — protected from being closed |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this". Different types cannot be mixed even if the numbers match. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |
| **Inherit** | When a child process is created, some of the parent's handles are copied across. Clear it if not needed |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
/* do not give this handle to the child */
SetHandleInformation(hFile, HANDLE_FLAG_INHERIT, 0);
/* to give it again: put HANDLE_FLAG_INHERIT in dwFlags */
```
