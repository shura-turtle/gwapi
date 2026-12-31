---
name: LoadLibraryW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Loads a DLL file into your process so it can be used.
  A DLL is a file containing a set of functions shared with other programs.
  After loading, you can look up and call the functions in that DLL with <code>GetProcAddress</code>.
why_use: >-
  Use it when you want to load a DLL only when needed at run time, rather than linking it at program start.
  Plugin systems, optional features, and choosing functions by Windows version
  are done this way.
related: [LoadLibraryExW, GetProcAddress, FreeLibrary, GetModuleHandleW]
pitfalls:
  - "If you give only a name and not a full path, Windows searches various locations in a defined search order. A fake DLL in a folder you did not intend could be loaded first (DLL planting / sideloading). For safety, give a full path, or use the search flags of LoadLibraryExW."
  - "A 32-bit program cannot load a 64-bit DLL, and vice versa. The architecture must match."
  - "Each load increases the DLL's reference count. When done, reduce it the same number of times with FreeLibrary."
keywords: [dll, load, plugin, library, dll load, module]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE LoadLibraryW(
  LPCWSTR lpLibFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpLibFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Name or full path of the DLL to load. For example `L"user32.dll"` or `L"C:\\MyApp\\plugin.dll"`. If there is no extension, `.dll` is assumed |

Given only a name, Windows searches in this order (the normal state with SafeDllSearchMode on) —

1. The folder containing your program (.exe)
2. System32 folder
3. The System folder (a leftover from the 16-bit era)
4. Windows folder
5. The current directory
6. Folders in the PATH environment variable

Before that, it checks whether the DLL is already loaded in the process and whether it is in the KnownDLLs list. If already loaded, it does not load it again; it returns the existing handle and only increases the reference count.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### DLL search order (when only a name is given)

| Name | Hex | Meaning |
|---|---|---|
| `1` | `—` | Folder containing your .exe |
| `2` | `—` | System32 folder |
| `3` | `—` | System folder inside the Windows folder (16-bit) |
| `4` | `—` | Windows folder |
| `5` | `—` | Current directory |
| `6` | `—` | Folders in PATH |

With SafeDllSearchMode on (the default), the current directory is searched after System32/Windows. For safety, use a flag such as LoadLibraryExW's `LOAD_LIBRARY_SEARCH_SYSTEM32` (`0x800`).

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HMODULE` | Handle to a loaded DLL/exe. In reality it is just its starting address in memory |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, an `HMODULE` handle — this is the base address where the DLL was loaded into memory. On failure, `NULL`; check the reason with `GetLastError()`.

- `ERROR_MOD_NOT_FOUND` (126) — the DLL was not found, or another DLL that DLL depends on is missing
- `ERROR_BAD_EXE_FORMAT` (193) — the file is not a DLL, or 32/64-bit mismatch
- `ERROR_DLL_INIT_FAILED` (1114) — load failed because the DLL's `DllMain` returned FALSE on `DLL_PROCESS_ATTACH`

On a successful load, the DLL's `DllMain` has already been called with `DLL_PROCESS_ATTACH`. At that time the loader lock is held, so you should not load other DLLs from inside `DllMain`; it can deadlock.

## Example

```c
HMODULE h = LoadLibraryW(L"user32.dll");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* Look up and call a function with GetProcAddress(h, "...") */

FreeLibrary(h);
```


## Malicious usage

**Attacker view** — Mainly used in DLL Sideloading / DLL Search Order Hijacking (MITRE ATT&CK T1574.002 / T1574.001). In concept, if an attacker places a fake DLL with the same name next to a legitimate program, the program loads the fake instead of the real one with this API, and the attacker's code runs under the legitimate program's name. Another kind is Reflective Loading / Manual Mapping (T1620) — techniques that load a DLL only from memory with no file on disk also use it to fool the loader.

**Defender view** — In Sysmon Event ID 7 (ImageLoad), watch for a legitimate exe loading a DLL from an unusual folder (Temp, Downloads, user folder), and loads of DLLs without a signature. The Microsoft-Windows-CodeIntegrity/Operational log and the ETW Microsoft-Windows-Threat-Intelligence provider can also catch suspicious loads.

Defense — do not load DLLs by short name; use a full path, restrict the search location with a flag such as `LOAD_LIBRARY_SEARCH_SYSTEM32`, and set permissions so users cannot write to the program folder.
