---
title: "Conventions: Error Handling"
description: "The check return -> GetLastError immediately -> FormatMessage pattern, and how HRESULT/NTSTATUS/WSAGetLastError differ."
---

**The WinAPI error-handling pattern is three steps — check the return value, call `GetLastError` immediately if it failed, then turn it into text.** The [error code guide](/gwapi/en/guides/what-is-an-error-code/) covers what an error code is; this guide is how to handle one in practice.

## Think of it this way

It's like a doctor leaving the "latest test result" on the desk — the moment the next patient walks in, the sheet is replaced with a new one. `GetLastError` is the same — call one more API and the value may change. That's why you save it the instant you know something failed. (The error code is separate for each thread, so another thread won't wipe yours.)

## The basic pattern

1. Check the return value first — how to check differs per API (see the [NULL/BOOL guide](/gwapi/en/guides/conventions-null-bool/))
2. If it failed, call [GetLastError](/gwapi/en/api/getlasterror/) **immediately** and save it in a variable — don't even call printf in between
3. Turn the saved code into human-readable text with [FormatMessageW](/gwapi/en/api/formatmessagew/)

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

When something succeeds, the `GetLastError` value means nothing — it may be a stale code left over from an earlier failure. Only look at it after a failure.

## Error systems by family

| Family | Where the error comes from | Example |
|---|---|---|
| Most of WinAPI | `GetLastError()` | CreateFileW failing gives ERROR_FILE_NOT_FOUND (2) |
| Winsock (sockets) | [WSAGetLastError()](/gwapi/en/api/wsagetlasterror/) | WSAECONNREFUSED — don't mix it up with GetLastError |
| Registry | The return value itself (LSTATUS) | If RegOpenKeyExW doesn't return ERROR_SUCCESS, that value is the error code |
| COM | The return value (HRESULT) | Check with FAILED(hr) |
| NT / BCrypt | The return value (NTSTATUS) | Check with NT_SUCCESS(st) |
| C runtime (fopen etc.) | `errno` | Not the same as a WinAPI error |

## "It succeeded but there's an error code"

Some codes aren't failures — they're information. You have to tell them apart —

| Code | Meaning |
|---|---|
| ERROR_MORE_DATA | The buffer is too small; the needed size is reported — call again with a bigger one ([two-call guide](/gwapi/en/guides/conventions-two-call/)) |
| ERROR_NO_MORE_ITEMS | The list is finished — the normal end of an enumeration, not an error |
| ERROR_ALREADY_EXISTS | With things like [CreateMutexW](/gwapi/en/api/createmutexw/), "you got the one that already existed" — success, with a warning |
| ERROR_IO_PENDING | Overlapped I/O has started and isn't finished yet — not a failure |

With things like `ERROR_ALREADY_EXISTS`, the return says success but you still look at the error code. In such places, calling [SetLastError](/gwapi/en/api/setlasterror/)(0) just before the call makes sure "this code really came from this API".

## Things to know

- Don't log just the error number — record which API and which file/path failed too. Whoever reads it later (including you) will be grateful.
- Text that `FormatMessageW` allocates with `FORMAT_MESSAGE_ALLOCATE_BUFFER` must be freed with `LocalFree` — see the [ownership guide](/gwapi/en/guides/conventions-ownership/).
- If your own function fails, follow the same pattern — leave a code with `SetLastError` and return FALSE/NULL — so callers can check it the usual way.
- If you're going to ignore an error, write a comment saying why — so the next person knows "it's fine if this doesn't exist".

## Related

[What is Error Code](/gwapi/en/guides/what-is-an-error-code/) · [Conventions: NULL, BOOL and Success Values](/gwapi/en/guides/conventions-null-bool/) · [GetLastError](/gwapi/en/api/getlasterror/) · [FormatMessageW](/gwapi/en/api/formatmessagew/) · [WSAGetLastError](/gwapi/en/api/wsagetlasterror/) · [SetLastError](/gwapi/en/api/setlasterror/)
