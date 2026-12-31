---
name: Module32FirstW
dll: kernel32.dll
header: tlhelp32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets information about the first module (exe/DLL) in a Toolhelp module
  snapshot. Read the rest with Module32NextW. The A version is Module32FirstA.
why_use: >-
  Used to find which DLLs are loaded in a process and where a module's
  base address is.
related: [CreateToolhelp32Snapshot, Module32NextW, EnumProcessModules]
pitfalls:
  - "Before calling, set me.dwSize = sizeof(MODULEENTRY32W) first. Forget it and the API fails."
  - "The snapshot must be taken with TH32CS_SNAPMODULE and the target PID. A process snapshot will not work."
  - "When a 64-bit process looks at a 32-bit process's modules, the snapshot must also include TH32CS_SNAPMODULE32."
keywords: [module32first, Module32FirstA, toolhelp, dll list, module list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL Module32FirstW(
  HANDLE           hSnapshot,
  LPMODULEENTRY32W lpme
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSnapshot | <span class="sal sal-in">[in]</span> | HANDLE | Handle from `CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid)` |
| lpme | <span class="sal sal-inout">[in, out]</span> | LPMODULEENTRY32W | Struct that receives the module information. `dwSize` must be set before calling |

Important fields — `szModule` (name, e.g. kernel32.dll), `szExePath` (full path), `modBaseAddr` (base address), `modBaseSize` (size in bytes), `hModule`, `th32ProcessID`.

## Values

**[TH32CS_*, ERROR_* Values →](/gwapi/en/api/module32firstw/values/)**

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

`TRUE` on success. If there is no module / on failure, `FALSE` + `GetLastError()` — `ERROR_NO_MORE_FILES` (18) when the list is exhausted.

## Example

```c
HANDLE snap = CreateToolhelp32Snapshot(
    TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32, pid);
if (snap == INVALID_HANDLE_VALUE) return 1;

MODULEENTRY32W me;
me.dwSize = sizeof(me);          /* do not forget */
if (Module32FirstW(snap, &me))
    wprintf(L"first: %s at %p\n", me.szModule, me.modBaseAddr);
CloseHandle(snap);
```
