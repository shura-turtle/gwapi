---
name: GetLastError
dll: kernel32.dll
header: errhandlingapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Returns the error code number explaining why the last Windows API
  failed. For example 5 = ERROR_ACCESS_DENIED (not permitted),
  2 = ERROR_FILE_NOT_FOUND (file not found).
why_use: >-
  When an API returns NULL/FALSE, you read this to learn the reason.
  Knowing only "it failed" without reading the error gives you nothing to fix.
related: [SetLastError, FormatMessageW]
pitfalls:
  - "Each thread has its own last error (thread-local). You cannot see another thread's error from here."
  - "Read it immediately after the failing API call. If another API (including printf) is called in between, the error code can be destroyed. Save it into a variable first."
  - "A successful API is not guaranteed to clear the last error. This value only means something when the API says it failed."
keywords: [last error, error code, error check]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetLastError(void);
```

## Parameters

No parameters.

## Values

**[Common error codes Values →](/gwapi/en/api/getlasterror/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

Returns this thread's last error code. It never fails. To turn the code into human-readable text, use `FormatMessageW`.

## Example

```c
HANDLE h = CreateFileW(L"C:\\nope.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h == INVALID_HANDLE_VALUE) {
    DWORD err = GetLastError();   /* save it immediately */
    printf("CreateFileW failed: %lu\n", err);
}
```
