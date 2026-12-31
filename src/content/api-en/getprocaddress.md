---
name: GetProcAddress
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Finds the address of a function in a loaded DLL by name.
  Once you have the address, you can turn it into a function pointer and call it directly.
why_use: >-
  The API you use as a pair with <code>LoadLibraryW</code>. Checking whether a function
  that only exists in a newer Windows version is present and calling it only if it is,
  or finding a plugin's entry point, is done this way. Because it isn't linked at program
  start, the program can still start on older versions.
related: [LoadLibraryW, LoadLibraryExW, GetModuleHandleW, LdrGetProcedureAddress]
pitfalls:
  - "The function name must be given as ANSI (char*), not Unicode. The name is case-sensitive — get the upper/lower case wrong and it won't be found."
  - "A C++ function's export name is often a mangled name (for example ?Foo@@YAXH@Z). If it wasn't exported with extern C, it can't be found by its simple name."
  - "The pointer you get lives only as long as the DLL stays loaded. After FreeLibrary it can't be called anymore."
  - "This API doesn't work on a DLL loaded with LOAD_LIBRARY_AS_DATAFILE."
keywords: [dll, function, export, address, ordinal, proc]
last_updated: "2026-12-30"
---

## Prototype

```c
FARPROC GetProcAddress(
  HMODULE hModule,
  LPCSTR  lpProcName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | The DLL handle. From `LoadLibraryW` or `GetModuleHandleW` |
| lpProcName | <span class="sal sal-in">[in]</span> | LPCSTR | Function name (ANSI string). Or, if you want to look it up by ordinal number, `MAKEINTRESOURCEA(number)` |

An ordinal means the function is exported by number instead of by name. To look it up by number, the high word of `lpProcName` must be zero and the low word must be the number — `MAKEINTRESOURCEA` makes that shape for you.

Even if the export is forwarded to another DLL, Windows follows it to the end and returns the real function address.

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hModule`** — a DLL/module handle. Where you get it: LoadLibraryW / GetModuleHandleW. Rights needed: only within the rights asked for when it was opened.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMODULE` | The handle of a loaded DLL/exe. Really it's just its starting address in memory |
| `LPCSTR` | The address of ASCII text (1 byte per character). The API only reads it |
| `LPCWSTR` | The address of Unicode text (W = wide, 2 bytes per character). C = constant; the API only reads it, doesn't change it. The text must end with `\0` |
| `HWND` | The handle of a window. Not the window itself — a number you show Windows |
| `UINT` | A 32-bit unsigned integer |
| `int` | A 32-bit integer (can be negative) |
| **Pointer** | The address of a place in memory. Not the data itself, the place where the data is. Like a sheet of paper with a house address — the paper is not the house |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

On success, the function's address (`FARPROC`); on failure, `NULL` and `GetLastError()` — normally `ERROR_PROC_NOT_FOUND` (127).

Because `FARPROC` is a generic pointer, you typedef it to the exact shape of the function you're going to call and cast it. If the parameter types are wrong the compiler can't catch it and it can crash at runtime, so check the signature carefully.

## Example

```c
typedef int (WINAPI *PFN_MessageBoxW)(HWND, LPCWSTR, LPCWSTR, UINT);

HMODULE h = LoadLibraryW(L"user32.dll");
if (!h) return 1;

PFN_MessageBoxW pMsgBox =
    (PFN_MessageBoxW)GetProcAddress(h, "MessageBoxW");
if (pMsgBox)
    pMsgBox(NULL, L"Hello", L"gwapi", MB_OK);

FreeLibrary(h);
```

## Malicious usage

**Attacker view** — This is the main API of the technique called Dynamic API Resolution (often seen together with T1106 Native API and T1027 Obfuscated Files or Information). In principle, malware doesn't write the names of the Windows functions it will use directly in the file; it looks them up and calls them with this API only at runtime — so just looking at the file (static analysis) doesn't tell you what it will do. Reflective loading and shellcode loaders also find function addresses this way.

**Defender view** — There is no Event that logs this one API, but EDRs can catch a suspicious process resolving many important functions one after another through ETW Microsoft-Windows-Threat-Intelligence and user-mode hooks. Looked at together with Sysmon Event ID 7, you can see which DLLs it is pulling in.

Defense — this API itself is not dangerous; normal programs use it too. As a defender, treat files that hide function names and exes with a very small import table as suspicious, and run them in a sandbox to check.
