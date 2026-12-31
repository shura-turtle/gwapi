---
name: GetModuleHandleExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows XP SP1+
summary: >-
  Gets the handle of a DLL already loaded into the process (or of your own .exe).
  How it differs from <code>GetModuleHandleW</code> is that a flag lets you choose
  whether the reference count goes up, and whether the DLL is pinned for good.
why_use: >-
  Used when you only want the handle and don't want to load the DLL if it isn't loaded yet.
  The other use is giving it an address and finding which DLL that address is in
  — useful in crash logs, hooks, and telling modules apart.
related: [GetModuleHandleW, LoadLibraryW, FreeLibrary, GetModuleFileNameW]
pitfalls:
  - "Called normally (flag 0), the reference count goes up. When you're done you have to call FreeLibrary. With UNCHANGED_REFCOUNT it doesn't go up and you must not Free either — but then there's a risk the DLL gets unloaded while you're still using it."
  - "With the PIN flag, the DLL can't be unloaded until the process closes. Even calling FreeLibrary won't get it out. Only use it if you really need it."
  - "If the DLL isn't loaded yet, this API doesn't load it for you, it fails. Use LoadLibraryW if you want to load it."
keywords: [module, handle, refcount, pin, from address, dll]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetModuleHandleExW(
  DWORD   dwFlags,
  LPCWSTR lpModuleName,
  HMODULE *phModule
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | The flags below. `0` means raise the count and give the handle |
| lpModuleName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | DLL name. `NULL` means your own .exe's handle. With the `FROM_ADDRESS` flag, this is not a name but an address inside the module |
| phModule | <span class="sal sal-out">[out]</span> | HMODULE* | Where the handle is put |

| Flag | Meaning |
|---|---|
| `GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT` (0x2) | Doesn't raise the reference count. Becomes the same as `GetModuleHandleW` |
| `GET_MODULE_HANDLE_EX_FLAG_PIN` (0x1) | Pins the DLL — it won't be unloaded until the process closes |
| `GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS` (0x4) | Treats `lpModuleName` as an address and finds the module containing that address |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### dwFlags — all GET_MODULE_HANDLE_EX_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `GET_MODULE_HANDLE_EX_FLAG_PIN` | `0x00000001` | Pin the DLL so it isn't unloaded |
| `GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT` | `0x00000002` | Don't raise the reference count |
| `GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS` | `0x00000004` | lpModuleName is not a name, it's an address |

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`dwFlags`** — the handle of the thing. Where you get it: the relevant create/open API. Rights needed: only within the rights asked for when it was opened.
- **`phModule`** — a DLL/module handle. Where you get it: LoadLibraryW / GetModuleHandleW. Rights needed: only within the rights asked for when it was opened.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | The address of Unicode text (W = wide, 2 bytes per character). C = constant; the API only reads it, doesn't change it. The text must end with `\0` |
| `HMODULE` | The handle of a loaded DLL/exe. Really it's just its starting address in memory |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Flags** | Options switched on/off one bit at a time. Combine them with `\|` (OR), for example `GENERIC_READ \| GENERIC_WRITE` |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

On success, nonzero with the handle in `*phModule`; on failure, `0` and `GetLastError()` — `ERROR_MOD_NOT_FOUND` (126) if the module isn't found.

## Example

```c
HMODULE h = NULL;

/* get the already-loaded ntdll handle, raising the count */
if (GetModuleHandleExW(0, L"ntdll.dll", &h)) {
    /* ... use it ... */
    FreeLibrary(h);   /* count was raised, so lower it back */
}

/* which module is an address in? */
HMODULE hOwner = NULL;
GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS |
                   GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT,
                   (LPCWSTR)&GetModuleHandleExW, &hOwner);
```
