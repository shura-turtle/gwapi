---
name: LoadLibraryExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  The advanced form of <code>LoadLibraryW</code>. With flags you can control
  where the DLL is searched for, and whether it is loaded to actually run
  or only to read its resources.
why_use: >-
  Mainly used for security. Narrowing the search location to just System32,
  for example, protects against DLL planting attacks where a fake DLL is planted.
  The other use is reading only resources such as icons and strings, without executing the DLL.
related: [LoadLibraryW, GetProcAddress, FreeLibrary]
pitfalls:
  - "A handle loaded with LOAD_LIBRARY_AS_DATAFILE is not a real module handle. You cannot call GetProcAddress on it, and DllMain does not run. It is only for reading resources."
  - "DONT_RESOLVE_DLL_REFERENCES is a legacy flag. Dependency DLLs are left unloaded, so calling a function can crash. For reading resources, use AS_DATAFILE / AS_IMAGE_RESOURCE."
  - "SEARCH flags cannot be combined with LOAD_WITH_ALTERED_SEARCH_PATH. Choose only one."
keywords: [dll, load, search order, security, datafile, resource, dll planting]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE LoadLibraryExW(
  LPCWSTR lpLibFileName,
  HANDLE  hFile,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpLibFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | DLL name or full path |
| hFile | <span class="sal sal-reserved">[reserved]</span> | HANDLE | Always leave as `NULL`. Reserved for the future |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Combination of the flags below. `0` is the same as `LoadLibraryW` |

Commonly used flags —

| Flag | Meaning |
|---|---|
| `LOAD_LIBRARY_SEARCH_SYSTEM32` (0x800) | Search only in System32. Safest for Windows DLLs |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` (0x200) | Search only in the folder containing your .exe |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` (0x100) | Search for its dependency DLLs in the folder containing the DLL being loaded (only works when a full path is given) |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` (0x400) | Search in folders you added with `AddDllDirectory` |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` (0x1000) | Search application dir + System32 + user dirs combined. PATH and the current directory are not included |
| `LOAD_WITH_ALTERED_SEARCH_PATH` (0x8) | Legacy method — starts searching from the folder containing the DLL. In new code, use the SEARCH flags instead |
| `LOAD_LIBRARY_AS_DATAFILE` (0x2) | Map it as data only, without executing. For reading resources |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` (0x20) | Like AS_DATAFILE, but the resource section is prepared like a normal image |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` (0x80) | Only allow loading DLLs signed by Microsoft |

Once you use any search flag, the current directory and PATH are no longer searched — that is the key security point. Even if an attacker plants a fake DLL in the current directory, it will not be loaded.

## Values

**[dwFlags (LOAD_*) Values →](/gwapi/en/api/loadlibraryexw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hFile`** — handle to a file. Obtained from: CreateFileW (NtCreateFile/NtOpenFile on NT). Required access: only the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `HMODULE` | Handle to a loaded DLL/exe. In reality it is just its starting address in memory |
| **Flags** | Options switched on/off one bit at a time. Combine them with `|` (OR), e.g. `GENERIC_READ | GENERIC_WRITE` |
| **Section** | A facility for sharing a region of memory. Mapping a file like memory and sharing data between processes are done with this |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, an `HMODULE`; on failure, `NULL` and `GetLastError()`. The error codes are the same as `LoadLibraryW` — 126 (not found), 193 (format / bitness mismatch), 1114 (DllMain failed).

With `LOAD_LIBRARY_AS_DATAFILE`, however, the returned handle carries markers in its low bits. So you cannot treat that handle as a base address and use it directly. When done, close it with `FreeLibrary` as usual.

## Example

```c
/* Search only in System32 — no way for a fake DLL to get in */
HMODULE h = LoadLibraryExW(L"winhttp.dll", NULL,
                           LOAD_LIBRARY_SEARCH_SYSTEM32);
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* ... GetProcAddress(h, "...") ... */

FreeLibrary(h);
```


## Malicious usage

**Attacker view** — Used like LoadLibraryW in DLL Sideloading (T1574.002) and Search Order Hijacking (T1574.001), but this API has more flags. Attackers exploit the flags to make the DLL be searched for first where they placed it, or load it as a data file to fool inspection tools (often combined with T1036 Masquerading). Reflective loading loaders also pull in dependency DLLs with this API.

**Defender view** — In Sysmon Event ID 7 (ImageLoad), watch for DLLs loaded from a user folder / Temp and DLLs without a signature. Unsigned image loads also appear in the CodeIntegrity log.

Defense — in your own programs, use this API's `LOAD_LIBRARY_SEARCH_SYSTEM32` / `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` flags to tightly restrict where it searches, and if not needed, never search the current directory.
