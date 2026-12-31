---
title: "Conventions: Error Handling"
description: "Check return, GetLastError immediately, FormatMessage. HRESULT/NTSTATUS/WSA differ."
---

**Pattern: check return → `GetLastError` immediately → text.** Any intervening API call can overwrite the code (per-thread, so other threads don't). ([What an error code is](/gwapi/en/guides/what-is-an-error-code/).)

1. Check the return value (per-API; [NULL/BOOL guide](/gwapi/en/guides/conventions-null-bool/))
2. On failure, [GetLastError](/gwapi/en/api/getlasterror/) **immediately**, save it — not even printf in between
3. [FormatMessageW](/gwapi/en/api/formatmessagew/) for text

```c
void PrintLastError(const wchar_t *what) {
    DWORD err = GetLastError();   // save it first of all
    wchar_t *msg = NULL;
    FormatMessageW(
        FORMAT_MESSAGE_ALLOCATE_BUFFER |
        FORMAT_MESSAGE_FROM_SYSTEM |
        FORMAT_MESSAGE_IGNORE_INSERTS,
        NULL, err, 0, (wchar_t *)&msg, 0, NULL);
    wprintf(L"%s failed (%lu): %s\n", what, err,
            msg ? msg : L"(no message)");
    if (msg) LocalFree(msg);      // free what Windows allocated
}

HANDLE hFile = CreateFileW(L"missing.txt", GENERIC_READ,
                           0, NULL, OPEN_EXISTING, 0, NULL);
if (hFile == INVALID_HANDLE_VALUE) {
    PrintLastError(L"CreateFileW");   // immediately — call nothing in between
    return 1;
}
```

On success GetLastError means nothing (stale leftover). Only read after failure.

## Error systems by family

| Family | Error from | Example |
|---|---|---|
| Most WinAPI | `GetLastError()` | CreateFileW → ERROR_FILE_NOT_FOUND (2) |
| Winsock | [WSAGetLastError()](/gwapi/en/api/wsagetlasterror/) | WSAECONNREFUSED; don't mix with GetLastError |
| Registry | Return value (LSTATUS) | Non-ERROR_SUCCESS return is the code |
| COM | Return value (HRESULT) | FAILED(hr) |
| NT / BCrypt | Return value (NTSTATUS) | NT_SUCCESS(st) |
| C runtime | `errno` | Not a WinAPI error |

## "Succeeded, but there's a code"

Some codes are information, not failure:

| Code | Meaning |
|---|---|
| ERROR_MORE_DATA | Buffer too small, needed size reported; retry bigger ([two-call](/gwapi/en/guides/conventions-two-call/)) |
| ERROR_NO_MORE_ITEMS | List finished — normal enumeration end |
| ERROR_ALREADY_EXISTS | [CreateMutexW](/gwapi/en/api/createmutexw/): got the existing one — success with warning |
| ERROR_IO_PENDING | Overlapped I/O started, not finished |

For these, call [SetLastError](/gwapi/en/api/setlasterror/)(0) before the API so the code provably came from it.

- Log API + file/path, not just the number.
- `FORMAT_MESSAGE_ALLOCATE_BUFFER` text → free with `LocalFree` ([ownership](/gwapi/en/guides/conventions-ownership/)).
- Your own failing functions: `SetLastError` + return FALSE/NULL, same pattern.
- Ignoring an error? Comment why.

## Related

[What is Error Code](/gwapi/en/guides/what-is-an-error-code/) · [Conventions: NULL, BOOL and Success Values](/gwapi/en/guides/conventions-null-bool/) · [GetLastError](/gwapi/en/api/getlasterror/) · [FormatMessageW](/gwapi/en/api/formatmessagew/) · [WSAGetLastError](/gwapi/en/api/wsagetlasterror/) · [SetLastError](/gwapi/en/api/setlasterror/)
