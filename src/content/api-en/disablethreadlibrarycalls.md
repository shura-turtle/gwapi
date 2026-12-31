---
name: DisableThreadLibraryCalls
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP+
summary: >-
  Turns off the <code>DLL_THREAD_ATTACH</code> / <code>DLL_THREAD_DETACH</code>
  notifications that come for a DLL every time a thread starts and every
  time a thread ends. Normally, every time a thread starts in the
  process, the <code>DllMain</code> of every loaded DLL has to be called.
why_use: >-
  If the DLL has nothing to prepare or clean up per thread, these
  notifications are just extra work. Turning them off makes thread
  startup faster and reduces contention for the loader lock.
related: [LoadLibraryW, FreeLibrary]
pitfalls:
  - "Do not call this for a DLL that relies on DllMain to prepare per-thread data (per-thread state). Because the thread attach notification will no longer come, a function may be called before the data is prepared and crash."
  - "What it turns off is only the thread notifications. DLL_PROCESS_ATTACH / DLL_PROCESS_DETACH will keep coming."
  - "This API does not turn off TLS callbacks. If TLS callbacks are used, they will keep running every time a thread starts."
  - "DLLs with the C runtime statically linked may have per-thread CRT preparation. If you are not sure, not turning it off is safer."
keywords: [dllmain, thread attach, detach, dll, performance, loader lock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DisableThreadLibraryCalls(
  HMODULE hLibModule
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hLibModule | <span class="sal sal-in">[in]</span> | HMODULE | The handle of the DLL whose notifications you want to turn off. Normally your own DLL itself — `hinstDLL`, the first parameter of `DllMain` |

The normal usage is to call it once inside the DLL's `DllMain` when `DLL_PROCESS_ATTACH` is received. After that, this DLL's `DllMain` is no longer called with thread notifications for new threads.

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Reference count decreased |
| `FALSE` | `0x0` | Failed — check GetLastError() |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hLibModule`** — a DLL/module handle. Where you get it: LoadLibraryW / GetModuleHandleW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HMODULE` | The handle of a loaded DLL/exe. In reality it is just its starting address in memory |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `HINSTANCE` | The handle of a program/DLL — the same thing as HMODULE |

## Return value

Nonzero on success; on failure `0` and `GetLastError()`. It tends to fail if the handle is wrong.

## Example

```c
BOOL WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved)
{
    if (fdwReason == DLL_PROCESS_ATTACH) {
        /* this DLL does nothing per thread */
        DisableThreadLibraryCalls(hinstDLL);
    }
    return TRUE;
}
```
