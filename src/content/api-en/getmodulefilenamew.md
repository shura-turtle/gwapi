---
name: GetModuleFileNameW
dll: kernel32.dll
header: libloaderapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gives the full file path of a module (exe/DLL).
  Pass NULL and you get your own exe's path.
why_use: >-
  Used to know where your program is running from, and to look
  for a config file next to the exe.
related: [GetModuleHandleW]
pitfalls:
  - "If the buffer is too small the path comes back cut off, and GetLastError is ERROR_INSUFFICIENT_BUFFER (122). Be careful if the return value equals the buffer size."
  - "The working directory and the exe's location are not the same. When looking for a file, get the exe location with this API first."
keywords: [module path, exe path, path]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetModuleFileNameW(
  HMODULE hModule,
  LPWSTR  lpFilename,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HMODULE | The module handle. `NULL` means your own exe |
| lpFilename | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the path |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (number of characters) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | The usual maximum path length — give a bigger buffer for long paths |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | This error when the buffer isn't big enough |

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hModule`** — a DLL/module handle. Where you get it: LoadLibraryW / GetModuleHandleW. Rights needed: only within the rights asked for when it was opened.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMODULE` | The handle of a loaded DLL/exe. Really it's just its starting address in memory |
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

Returns the number of characters copied. On failure, `0` + `GetLastError()`.

## Example

```c
WCHAR path[MAX_PATH];
DWORD n = GetModuleFileNameW(NULL, path, MAX_PATH);
if (n) wprintf(L"exe: %s\n", path);
```

## Malicious usage

**Attacker view** — Malware uses this API, which asks for its own exe/DLL path, to check where it is running from — for example doing nothing if the path is a temp folder or an analysis environment's path, or copying its own file elsewhere to set up persistence (System Information Discovery, T1082 / System Checks, T1497.001).

**Defender view** — Executables running from temp/AppData (the Image path in Sysmon Event 1), and processes that stop after checking their path.

Defense — restrict running executables from user-writable folders with AppLocker/WDAC.
