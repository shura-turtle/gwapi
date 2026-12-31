---
name: FreeLibrary
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Releases a loaded DLL. It does not actually unload the DLL immediately —
  it decrements the reference count by one. Only when the count reaches zero does the DLL
  really leave the process memory.
why_use: >-
  Used to unload a plugin, release the lock on a DLL file so it can be updated,
  or reclaim memory. One Load, one Free —
  keep the pair balanced.
related: [LoadLibraryW, LoadLibraryExW, GetModuleHandleExW, LdrUnloadDll]
pitfalls:
  - "GetModuleHandleW does not increase the reference count. If you FreeLibrary that handle, you may unload a DLL someone else is using. Only Free handles from LoadLibrary / GetModuleHandleExW (without UNCHANGED_REFCOUNT)."
  - "Calling function pointers into a freed DLL will crash. Stop using all the pointers before freeing."
  - "Don't call FreeLibrary from inside DllMain. The loader lock is held then, so it can deadlock."
keywords: [dll, unload, free, refcount, reference count]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FreeLibrary(
  HMODULE hLibModule
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hLibModule | <span class="sal sal-in">[in]</span> | HMODULE | Handle obtained from `LoadLibraryW` / `LoadLibraryExW` / `GetModuleHandleExW` |

The reference count works like this — call `LoadLibraryW` three times for one DLL and the count is 3, with all three handles having the same value. Call `FreeLibrary` once and it becomes 2; the DLL is still there. Only after all three are freed does the count reach zero, the DLL's `DllMain` is called with `DLL_PROCESS_DETACH`, and it is unloaded from memory.

Note — DLLs linked in from process start (for example kernel32) do not need to be freed. When the process exits, Windows cleans everything up.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Reference count decremented |
| `FALSE` | `0x0` | Failure — check GetLastError() |

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hLibModule`** — handle of the DLL/module. Obtained from: LoadLibraryW / GetModuleHandleW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMODULE` | Handle of a loaded DLL/exe. In reality it is the start address in memory |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

A nonzero value on success, `0` and `GetLastError()` on failure. An invalid handle typically gives `ERROR_INVALID_HANDLE` (6).

Note that a successful Free only means the count was decremented. If it was loaded from elsewhere too, the DLL may still remain in memory.

## Example

```c
HMODULE h = LoadLibraryW(L"plugin.dll");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }

/* ... use the plugin functions ... */

FreeLibrary(h);   /* decrement the count; unload at zero */
h = NULL;
```
