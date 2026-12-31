---
name: GetModuleBaseNameW
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives just a module's file name (no path),
  for example kernel32.dll. The A version is GetModuleBaseNameA.
  Since Windows 7 it also exists in kernel32.dll under the name
  K32GetModuleBaseNameW.
why_use: >-
  Used to turn the handles from EnumProcessModules into names
  and tell which DLL each one is. If you want the process name,
  take the name of the first module (the exe).
related: [EnumProcessModules, EnumProcesses, OpenProcess]
pitfalls:
  - "You only get the name; if you want the full path, use GetModuleFileNameExW."
  - "It fails if the process handle doesn't have PROCESS_QUERY_INFORMATION | PROCESS_VM_READ access."
keywords: [module base name, GetModuleBaseNameA, K32GetModuleBaseNameW, dll name, process name]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetModuleBaseNameW(
  HANDLE  hProcess,
  HMODULE hModule,
  LPWSTR  lpBaseName,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | The process handle |
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | Handle of the module whose name you want (from `EnumProcessModules`) |
| lpBaseName | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the name |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (in characters) |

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

- **`hProcess`** — a process handle. Where you get it: OpenProcess / CreateProcessW (NtOpenProcess for NT). Rights needed: only within the PROCESS_* access you asked for — for example PROCESS_VM_READ to read.
- **`hModule`** — a DLL/module handle. Where you get it: LoadLibraryW / GetModuleHandleW. Rights needed: only within the rights asked for when it was opened.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `HMODULE` | The handle of a loaded DLL/exe. Really it's just its starting address in memory |
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |

## Return value

Returns the number of characters copied (not counting the terminating `\0`). On failure, `0` + `GetLastError()` — `ERROR_ACCESS_DENIED` (5) if access is insufficient.

## Example

```c
HMODULE mods[1];
DWORD needed;
if (EnumProcessModules(hProcess, mods, sizeof(mods), &needed)) {
    WCHAR name[MAX_PATH];
    if (GetModuleBaseNameW(hProcess, mods[0], name, MAX_PATH))
        wprintf(L"exe: %s\n", name);
}
```
