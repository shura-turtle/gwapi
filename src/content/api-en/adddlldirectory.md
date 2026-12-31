---
name: AddDllDirectory
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows 8+
summary: >-
  Adds a folder to the list of places searched for DLLs. You can add many
  folders and remove them one by one.
why_use: >-
  When your DLLs live in subfolders (e.g. plugins\, libs\), so LoadLibraryW
  searches those folders too. Safer and easier to control than SetDllDirectoryW.
related: [SetDllDirectoryW, LoadLibraryExW, LoadLibraryW, FreeLibrary]
pitfalls:
  - "For these folders to actually be searched, LoadLibraryExW needs the LOAD_LIBRARY_SEARCH_USER_DIRS (or DEFAULT_DIRS) flag, or you must set it up first with SetDefaultDllDirectories. Just calling this alone does not mean a plain LoadLibraryW will search them."
  - "Keep the returned cookie — you need it to remove the folder with RemoveDllDirectory(cookie). The cookie is not a handle; don't call CloseHandle on it."
  - "Don't pass a relative path; pass a full path. If the current folder changes, the path will point somewhere else."
keywords: [DLL directory, plugin folder, RemoveDllDirectory, SetDefaultDllDirectories]
last_updated: "2026-12-30"
---

## Prototype

```c
DLL_DIRECTORY_COOKIE AddDllDirectory(
  PCWSTR NewDirectory
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| NewDirectory | <span class="sal sal-in">[in]</span> | PCWSTR | Full path of the folder to add |

## Values

**[DLL search location flags Values →](/gwapi/en/api/adddlldirectory/values/)**

## Terms

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "use this one". Numbers of different types can't be mixed even if they match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DLL_DIRECTORY_COOKIE` | The marker number used to remove the folder you added. Not a handle |
| `PCWSTR` | Address of a Unicode string (same as LPCWSTR) |

## Return value

On success, a cookie. On failure, `NULL` + `GetLastError()`.

## Example

```c
DLL_DIRECTORY_COOKIE c = AddDllDirectory(L"C:\\MyApp\\libs");
if (!c) { printf("fail: %lu\n", GetLastError()); return 1; }
HMODULE h = LoadLibraryExW(L"mylib.dll", NULL,
    LOAD_LIBRARY_SEARCH_USER_DIRS | LOAD_LIBRARY_SEARCH_SYSTEM32);
/* after use: RemoveDllDirectory(c); */
```

## Malicious usage

**Attacker view** — Related to DLL Search Order Hijacking (T1574.001). Because this API can add a new folder to the DLL search list, an attacker who can get it called inside a program can insert a folder containing their own DLL into the search list and replace DLLs loaded afterwards. It also shows up in hijacks that abuse plugin systems.

**Defender view** — In Sysmon Event ID 7 (ImageLoad), look for DLLs loaded from a location that is not the program's normal folder. EDR API telemetry may also show this function being called by a suspicious process.

Defense — make sure directories your program adds are writable only by admins, and never pass a path that came from user input directly to this API.
