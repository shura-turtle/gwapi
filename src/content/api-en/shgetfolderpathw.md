---
name: SHGetFolderPathW
dll: shell32.dll
header: shlobj_core.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  Gets the path of special folders such as Desktop, Documents, and AppData
  by giving a CSIDL number. It is the old way, but it is seen a lot in
  old code.
why_use: >-
  Where a user's AppData is differs on every machine — you cannot guess
  the name and assemble it yourself. This API asks Windows.
  For new code, using SHGetKnownFolderPath is better.
related: [SHGetKnownFolderPath, GetTempPathW, ExpandEnvironmentStringsW]
pitfalls:
  - "The buffer must be MAX_PATH (260) characters. If smaller, the path is cut off."
  - "Combining CSIDL_FLAG_CREATE (0x8000) creates the folder if it does not exist yet. Without it, only the path is returned; the folder may or may not exist."
  - "Microsoft marks this API as old (deprecated). For new code, use SHGetKnownFolderPath."
keywords: [AppData, Documents, CSIDL, folder path, SHGetFolderPathA]
last_updated: "2026-12-30"
---

## Prototype

```c
HRESULT SHGetFolderPathW(
  HWND   hwnd,
  int    csidl,
  HANDLE hToken,
  DWORD  dwFlags,
  LPWSTR pszPath
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hwnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Owner window. Normally `NULL` |
| csidl | <span class="sal sal-in">[in]</span> | int | Number saying which folder — `CSIDL_APPDATA` (0x001A), `CSIDL_DESKTOP` (0x0000), `CSIDL_PERSONAL` (Documents, 0x0005), `CSIDL_PROGRAM_FILES` (0x0026), etc. |
| hToken | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Give a token handle only if getting it for another user. Normally `NULL` (your own user) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `SHGFP_TYPE_CURRENT` (0) = current path, `SHGFP_TYPE_DEFAULT` (1) = default path |
| pszPath | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the path. Give it `MAX_PATH` size |

## Values

**[nFolder (CSIDL_*) Values →](/gwapi/en/api/shgetfolderpathw/values/)**

## Terms

| Term | Explanation |
|---|---|
| **CSIDL** | A numeric code assigned to each special folder. Nowadays KNOWNFOLDERID is replacing it |
| `HRESULT` | COM-style result code. `S_OK` (0) means success. Check with `SUCCEEDED()` / `FAILED()` |
| `LPWSTR` | Address of a buffer to put a Unicode string in. The API writes the path here |
| `HWND` | Handle of a window |
| `HANDLE` | A handle issued by Windows |
| `DWORD` | 32-bit unsigned integer |
| **Buffer** | A place in memory where data is put temporarily |

## Return value

On success `S_OK` and the path in the buffer. On failure it returns an HRESULT error code such as `E_FAIL`.

## Example

```c
WCHAR path[MAX_PATH];
HRESULT hr = SHGetFolderPathW(NULL, CSIDL_APPDATA, NULL,
                              SHGFP_TYPE_CURRENT, path);
if (SUCCEEDED(hr))
    wprintf(L"AppData: %s\n", path);
```
