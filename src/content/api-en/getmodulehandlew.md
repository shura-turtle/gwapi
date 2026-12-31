---
name: GetModuleHandleW
dll: kernel32.dll
header: libloaderapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gives the base address of a DLL already loaded into your process (or of the exe itself).
  It doesn't load anything new — it only finds what's already there.
why_use: >-
  Used together with GetProcAddress to find a DLL function's address, and
  to know your own exe's base address. It also always shows up in injection.
related: [GetModuleFileNameW, CreateRemoteThread]
pitfalls:
  - "Pass NULL and you get your own exe's handle (base address) back."
  - "If the DLL isn't loaded yet it returns NULL, and the error is ERROR_MOD_NOT_FOUND (126). Use LoadLibraryW if you want to load it."
  - "You don't need to close the returned handle with FreeLibrary — the reference count wasn't raised."
keywords: [module handle, base address, dll, kernel32]
last_updated: "2026-12-30"
---

## Prototype

```c
HMODULE GetModuleHandleW(
  LPCWSTR lpModuleName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpModuleName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | DLL name, for example `L"kernel32.dll"`. `NULL` means your own exe |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of Unicode text (W = wide, 2 bytes per character). C = constant; the API only reads it, doesn't change it. The text must end with `\0` |
| `HMODULE` | The handle of a loaded DLL/exe. Really it's just its starting address in memory |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

On success, the module handle = base address. If not found, `NULL` + `GetLastError()`.

## Example

```c
HMODULE k32 = GetModuleHandleW(L"kernel32.dll");
FARPROC fn = GetProcAddress(k32, "LoadLibraryW");
printf("LoadLibraryW = %p\n", fn);
```

## Malicious usage

**Attacker view** — This API, which takes the address of an already-loaded DLL, is used in dynamic API resolution — finding the functions it needs only while running, so the names don't show in the import table (Native API, T1106). It can also be the start of the unhooking technique, taking ntdll's address to strip EDR hooks (Impair Defenses, T1562.001).

**Defender view** — Processes with very few imports that resolve lots of APIs at runtime, and strange DLL loads in Sysmon Event 7 (ImageLoaded).

Defense — keep the EDR's behavior detection on, and don't decide on static import checks alone.
