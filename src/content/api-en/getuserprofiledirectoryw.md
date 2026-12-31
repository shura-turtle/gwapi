---
name: GetUserProfileDirectoryW
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Gets the profile folder path of the user who owns the token (for example C:\Users\BROO).
  This API is more reliable than guessing it from the user name —
  the profile folder name does not always match the user name.
why_use: >-
  Use it when a service needs to find a user's Documents, AppData, and similar folders,
  or to set the working directory before CreateProcessAsUserW.
  The %USERPROFILE% environment variable only shows your own profile —
  this shows the profile of the other user whose token you pass.
related: [LoadUserProfileW, UnloadUserProfile, CreateProcessAsUserW, WTSQueryUserToken]
pitfalls:
  - "If the buffer is too small it returns FALSE and puts the required size (including the final \\0) in lpcchSize. Allocate a new buffer of that size and call again."
  - "Getting the profile folder path is not the same as the profile being loaded. If you need the registry hive (HKEY_CURRENT_USER), call LoadUserProfileW separately."
  - "If the user has never logged on, the profile folder itself may not exist yet. You get a path, but check separately whether the folder exists."
keywords: [user profile directory, profile folder, USERPROFILE, userenv, profile path, find user folder]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserProfileDirectoryW(
  HANDLE  hToken,
  LPWSTR  lpProfileDir,
  LPDWORD lpcchSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Token handle of the user whose profile you want. Must include `TOKEN_QUERY` access. Obtained from: OpenProcessToken, LogonUserW, WTSQueryUserToken |
| lpProfileDir | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer the path string is written into. If you do not know the size yet, pass `NULL` and ask for the size first |
| lpcchSize | <span class="sal sal-inout">[in, out]</span> | LPDWORD | On input, the buffer size (in characters, not bytes). On return, the size actually written, or the required size if the buffer was too small |

## Values

**[Required token access for hToken, common errors — Values →](/gwapi/en/api/getuserprofiledirectoryw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hToken`** — handle to a token. Type: token handle. Obtained from: OpenProcessToken / LogonUserW / WTSQueryUserToken. Required access: `TOKEN_QUERY` (`0x0008`).
- **Do not mix types** — passing a file handle where a token is expected fails with `ERROR_INVALID_HANDLE`.
- Close it with `CloseHandle` when done. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the object itself — a number that says "I will use this" |
| `LPWSTR` | Address of a buffer for writing a Unicode string (W = wide, 2 bytes per character) |
| `LPDWORD` | Address of a place holding a DWORD value. The API writes a number back there |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **User profile** | One user's own folder plus registry part. Lives under `C:\Users\<name>` |
| **Token** | A bundle of one user's identity and rights |
| **Buffer** | A region of memory for temporarily holding data. Its size is given in advance; if it is too small, the API tells you the required size |
| **NULL** | The value 0, meaning nothing / not provided |

## Return value

On success, `TRUE`, and the path is in `lpProfileDir`. On failure, `FALSE` — most commonly the buffer is too small (`ERROR_INSUFFICIENT_BUFFER` 122), in which case `lpcchSize` shows the required size.

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

/* Assume hToken is another user's token */
DWORD cch = 0;
GetUserProfileDirectoryW(hToken, NULL, &cch);   /* ask for the size first */
WCHAR *dir = malloc(cch * sizeof(WCHAR));
if (!GetUserProfileDirectoryW(hToken, dir, &cch)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
wprintf(L"profile: %s\n", dir);   /* e.g. C:\Users\BROO */
free(dir);
```
