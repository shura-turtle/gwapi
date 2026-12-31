---
name: SHGetKnownFolderPath
dll: shell32.dll
header: shlobj_core.h
category: shell
status: documented
min_windows: Windows Vista+
summary: >-
  The modern way to get the paths of special folders such as Desktop, Documents,
  Downloads, and AppData. It is the replacement for
  SHGetFolderPathW.
why_use: >-
  If you guess a folder's location yourself, it often goes wrong because the user
  moved the folder, OneDrive is connected, and so on. This API
  asks Windows and gives the true path. Finding AppData to store
  config/data is the most common use.
related: [SHGetFolderPathW, GetTempPathW, ExpandEnvironmentStringsW]
pitfalls:
  - "The returned string must be freed with CoTaskMemFree. Not free(), not LocalFree — only CoTaskMemFree."
  - "FOLDERIDs are GUID values. Do not write the numbers yourself — use names such as FOLDERID_Desktop, FOLDERID_RoamingAppData."
keywords: [AppData, Downloads, FOLDERID, folder path, known folder]
last_updated: "2026-12-30"
---

## Prototype

```c
HRESULT SHGetKnownFolderPath(
  REFKNOWNFOLDERID rfid,
  DWORD            dwFlags,
  HANDLE           hToken,
  PWSTR            *ppszPath
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| rfid | <span class="sal sal-in">[in]</span> | REFKNOWNFOLDERID | Which folder — `FOLDERID_Desktop`, `FOLDERID_Documents`, `FOLDERID_Downloads`, `FOLDERID_RoamingAppData` (AppData\\Roaming), `FOLDERID_LocalAppData` (AppData\\Local), `FOLDERID_ProgramFiles`, etc. |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0`. `KF_FLAG_CREATE` (0x00008000) creates the folder if it does not exist yet |
| hToken | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Give a token handle only if getting it for another user. Normally `NULL` |
| ppszPath | <span class="sal sal-out">[out]</span> | PWSTR* | Returns the address of the path string. Free it with `CoTaskMemFree` when done |

## Values

**[dwFlags, rfid (FOLDERID_*) Values →](/gwapi/en/api/shgetknownfolderpath/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Known folder** | Special folders Windows knows about — Desktop, Documents, AppData, etc. Even if moved, Windows tracks them |
| **GUID** | A unique 128-bit number. Each folder is distinguished by one |
| `REFKNOWNFOLDERID` | Address of a folder GUID. Just pass `FOLDERID_...` names |
| `PWSTR*` | A place to receive the address of a Unicode string. The API creates the string itself and gives the address |
| `HRESULT` | COM-style result code. `S_OK` (0) means success |
| `DWORD` | 32-bit unsigned integer |
| `HANDLE` | A handle issued by Windows |

## Return value

On success `S_OK` and the path string in `*ppszPath`. On failure it returns an HRESULT error code.

## Example

```c
PWSTR path = NULL;
HRESULT hr = SHGetKnownFolderPath(&FOLDERID_RoamingAppData,
                                  0, NULL, &path);
if (SUCCEEDED(hr)) {
    wprintf(L"AppData: %s\n", path);
    CoTaskMemFree(path);   /* must be freed */
}
```
