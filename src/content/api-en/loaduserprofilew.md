---
name: LoadUserProfileW
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Loads a user's profile — prepares the profile folder and mounts their registry
  hive (ntuser.dat) under HKEY_USERS. When the user logs on themselves,
  Windows does this automatically, but a service merely impersonating
  the user does not load the profile —
  you must call this API yourself.
why_use: >-
  A SYSTEM service must load it first before starting a program as the user
  with CreateProcessAsUserW, or when it wants to use the user's registry / AppData
  correctly. Without it, the program runs with the default profile and
  settings go missing and folders cannot be found.
related: [UnloadUserProfile, GetUserProfileDirectoryW, CreateProcessAsUserW, LogonUserW]
pitfalls:
  - "The caller must be an administrator or LocalSystem, and also needs SeBackupPrivilege and SeRestorePrivilege. Merely impersonating an admin is not enough — the process itself must be admin/SYSTEM."
  - "On success, a registry key handle is returned in PROFILEINFO.hProfile. Do not CloseHandle/RegCloseKey it — give it to UnloadUserProfile, which closes it."
  - "Fill PROFILEINFO.dwSize with sizeof(PROFILEINFOW) first, and lpUserName must be given. The other fields can normally be left NULL."
  - "Everything loaded must be unloaded again with UnloadUserProfile. If not, the profile stays locked and causes problems when the user logs off."
keywords: [load user profile, PROFILEINFO, registry hive, ntuser, userenv, load profile, service user profile]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LoadUserProfileW(
  HANDLE         hToken,
  LPPROFILEINFOW lpProfileInfo
);

typedef struct _PROFILEINFOW {
  DWORD   dwSize;         /* must fill in sizeof(PROFILEINFOW) */
  DWORD   dwFlags;        /* PI_* flags */
  LPWSTR  lpUserName;     /* user name (required) */
  LPWSTR  lpProfilePath;  /* roaming profile path, normally NULL */
  LPWSTR  lpDefaultPath;  /* default profile path, normally NULL */
  LPWSTR  lpServerName;   /* domain controller name, normally NULL */
  LPWSTR  lpPolicyPath;   /* policy path, normally NULL */
  HANDLE  hProfile;       /* [out] registry hive handle is returned */
} PROFILEINFOW;
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Token handle of the user whose profile is to be loaded. Must include all three of `TOKEN_QUERY`, `TOKEN_IMPERSONATE`, and `TOKEN_DUPLICATE` access. Obtained from: LogonUserW, OpenProcessToken, DuplicateToken |
| lpProfileInfo | <span class="sal sal-inout">[in, out]</span> | LPPROFILEINFOW | Address of a PROFILEINFOW struct. On input fill in `dwSize`, `dwFlags`, and `lpUserName`; on success the hive handle is returned in `hProfile` |

### PROFILEINFOW fields

| Field | Meaning |
|---|---|
| dwSize | Struct size. Fails if `sizeof(PROFILEINFOW)` is not filled in |
| dwFlags | `PI_NOUI` / `PI_APPLYPOLICY` flags (see the table below) |
| lpUserName | User name string. Must be given |
| lpProfilePath | Server path of the roaming profile. `NULL` for a local profile |
| lpDefaultPath | Default profile path to copy from when creating a new profile. Normally `NULL` |
| lpServerName | Name of the validating domain controller. Normally `NULL` |
| lpPolicyPath | Policy file path. Normally `NULL` |
| hProfile | [out] Root registry key handle of the user hive (`KEY_ALL_ACCESS`). Can be used in place of HKEY_CURRENT_USER. Do not close it yourself — UnloadUserProfile closes it |

## Values

**[PROFILEINFOW.dwFlags (PI_*), profile types, required token access for hToken — Values →](/gwapi/en/api/loaduserprofilew/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hToken`** — handle to a token. Type: token handle. Required access: `TOKEN_QUERY | TOKEN_IMPERSONATE | TOKEN_DUPLICATE`.
- **`hProfile`** — handle to a registry key (user hive root). Type: registry key handle, opened with `KEY_ALL_ACCESS`. **Do not close it yourself** — give it to UnloadUserProfile.
- **Do not mix types** — passing a token handle where a registry key is expected fails with an error.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the object itself — a number that says "I will use this" |
| `LPPROFILEINFOW` | Address of a PROFILEINFOW struct (LP = pointer, W = Unicode) |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| `DWORD` | 32-bit unsigned integer. Used for sizes and flags |
| **User profile** | A user's own folder plus registry part (ntuser.dat) |
| **Registry hive** | A file that becomes a branch of the registry tree. The user hive is mounted under HKEY_USERS\\<SID> |
| **Impersonate** | A thread temporarily pretending to be another user while it works |
| **Struct** | A layout grouping related data together. Each field has its own meaning |
| **NULL** | The value 0, meaning nothing / not provided |

## Return value

On success, `TRUE`, and the hive handle is in `lpProfileInfo->hProfile`. On failure, `FALSE` — most commonly not being admin/SYSTEM, or lacking the privileges (SeBackupPrivilege / SeRestorePrivilege) (`ERROR_ACCESS_DENIED` 5 / `ERROR_PRIVILEGE_NOT_HELD` 1314).

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

/* hToken = token from LogonUserW; must be running as admin/SYSTEM */
PROFILEINFOW pi = {0};
pi.dwSize = sizeof(pi);
pi.dwFlags = PI_NOUI;
pi.lpUserName = L"BROO";

if (!LoadUserProfileW(hToken, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... CreateProcessAsUserW(hToken, ...) can be started here ... */
UnloadUserProfile(hToken, pi.hProfile);  /* this closes hProfile */
```
