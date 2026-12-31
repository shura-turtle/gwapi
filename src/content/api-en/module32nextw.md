---
name: Module32NextW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets the next module from a Toolhelp module snapshot. Start with
  Module32FirstW and call this in a loop to get the full DLL list.
  The A version is Module32NextA.
why_use: >-
  Used to walk through all modules in a process and find the base address
  of a DLL with a given name.
related: [CreateToolhelp32Snapshot, Module32FirstW, EnumProcessModules]
pitfalls:
  - "Do not start from Next without calling Module32FirstW. The chain goes First → Next → Next ... in order."
  - "FALSE with ERROR_NO_MORE_FILES (18) means the list is finished, not a real error."
  - "Once dwSize is set before First, there is no need to set it again for the Next calls."
keywords: [module32next, Module32NextA, toolhelp, dll list, module list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Module32NextW(
  HANDLE           hSnapshot,
  LPMODULEENTRY32W lpme
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | Handle from `CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid)` |
| lpme | <span class="sal sal-inout">[in, out]</span> | LPMODULEENTRY32W | Struct that receives the next module's information (`dwSize` must already be set) |

The fields are the same as in `Module32FirstW` — `szModule`, `szExePath`, `modBaseAddr`, `modBaseSize`, `hModule`.

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/en/api/module32nextw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hSnapshot`** — handle of the DLL/module. Where you get it: LoadLibraryW / GetModuleHandleW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Struct** | A form that groups related information. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |

## Return value

`TRUE` if there is a next module. At the end of the list, `FALSE` + `ERROR_NO_MORE_FILES` (18) — that is the normal ending.

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(
    TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32, pid);
if (snap == INVALID_HANDLE_VALUE) return 1;

MODULEENTRY32W me;
me.dwSize = sizeof(me);
if (Module32FirstW(snap, &me)) {
    do {
        wprintf(L"%p  %s\n", me.modBaseAddr, me.szModule);
    } while (Module32NextW(snap, &me));
}
CloseHandle(snap);
```
