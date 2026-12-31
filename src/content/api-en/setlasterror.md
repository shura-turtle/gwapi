---
name: SetLastError
dll: kernel32.dll
header: errhandlingapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Sets your own thread's last error code yourself.
  Whoever calls GetLastError() afterwards sees this value.
why_use: >-
  Used so a function/library you wrote can tell the caller the reason when it fails —
  just like Windows APIs do. Also used to save an error so cleanup code does not
  overwrite it, then restore it afterwards.
related: [GetLastError, FormatMessageW]
pitfalls:
  - "If you want the last error cleared to 0 when your function succeeds, you must call SetLastError(0) yourself. It does not clear automatically."
  - "It is thread-local, so it only affects your own thread. You cannot send an error to another thread."
keywords: [set last error, set error code, error]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID SetLastError(
  DWORD dwErrCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwErrCode | <span class="sal sal-in">[in]</span> | DWORD | The error code to set. Normally the `ERROR_...` constants are used |

## Values

**[Common error codes Values →](/gwapi/en/api/setlasterror/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Returns nothing (`VOID`). It cannot fail.

## Example

```c
BOOL MyOpen(const WCHAR *path) {
    if (!path) {
        SetLastError(ERROR_INVALID_PARAMETER);
        return FALSE;   /* the caller can check with GetLastError() */
    }
    /* ... */
    return TRUE;
}
```
