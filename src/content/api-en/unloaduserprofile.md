---
name: UnloadUserProfile
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Unloads a user profile loaded with LoadUserProfileW —
  it removes the registry hive from HKEY_USERS and closes the
  hProfile handle. Every Load must be matched by one Unload.
why_use: >-
  If a profile stays loaded and is never unloaded, the ntuser.dat file stays locked and user logoff / roaming profile sync run into problems. A service must clean up with this after finishing work as the user.
related: [LoadUserProfileW, GetUserProfileDirectoryW, CreateProcessAsUserW]
pitfalls:
  - "Do not CloseHandle / RegCloseKey hProfile yourself — this API closes it. Closing twice can cause an error / crash."
  - "Close every handle to registry keys inside the user hive first. If any is still open, the hive cannot be unloaded and it tends to return FALSE."
  - "Wait until processes started with CreateProcessAsUserW have finished before unloading. Unloading while a process is running can make its registry settings disappear."
  - "The caller must be an administrator / LocalSystem (same as LoadUserProfileW)."
keywords: [unload user profile, remove profile, registry hive unload, userenv, hProfile]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnloadUserProfile(
  HANDLE hToken,
  HANDLE hProfile
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | The user token handle used when the profile was loaded. Must include `TOKEN_QUERY`, `TOKEN_IMPERSONATE`, `TOKEN_DUPLICATE` access |
| hProfile | <span class="sal sal-in">[in]</span> | HANDLE | The registry hive handle LoadUserProfileW returned in `PROFILEINFO.hProfile`. This API closes it |

## Values

**[Token access required on hToken, profile type Values →](/gwapi/en/api/unloaduserprofile/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hToken`** — a token handle. Type: token handle. Close it yourself with `CloseHandle` when done.
- **`hProfile`** — a registry key handle (the user hive root). Type: registry key handle. **This API closes it** — do not close it again yourself.
- **Types cannot be mixed** — swapping the token and hProfile positions makes it fail.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the object itself — a number saying "I will use this" |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **User profile** | The user's own folder + registry portion (ntuser.dat) |
| **Registry hive** | A branch of a file mounted into the registry. Unloading means removing that branch again |
| **Token** | The thing that holds a user's identity + rights |
| **NULL** | The value 0, meaning nothing / not supplied |

## Return value

`TRUE` on success — the hive is unloaded and hProfile is already closed. `FALSE` on failure — most often key handles inside the hive are still open, or the caller is not admin/SYSTEM. On failure, assume the profile is still loaded, check your handles, and try again.

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

PROFILEINFOW pi = {0};
pi.dwSize = sizeof(pi);
pi.dwFlags = PI_NOUI;
pi.lpUserName = L"BROO";

if (LoadUserProfileW(hToken, &pi)) {
    /* ... work as the user, wait for processes to finish ... */
    if (!UnloadUserProfile(hToken, pi.hProfile))
        printf("unload fail: %lu\n", GetLastError());
    /* Do not close pi.hProfile again — UnloadUserProfile already closed it */
}
```
