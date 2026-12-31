---
name: LdrUnloadDll
dll: ntdll.dll
header: phnt / not in winternl.h (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  The internal API that unloads a DLL. <code>FreeLibrary</code>
  calls this behind the scenes. It decrements the reference count by one, and
  when it reaches zero, calls <code>DllMain</code> with <code>DLL_PROCESS_DETACH</code>
  and removes the DLL from memory.
why_use: >-
  Usually seen paired with <code>LdrLoadDll</code>. In analysis, seeing this name tells you
  the program is releasing a DLL. For your own new program,
  you should use only <code>FreeLibrary</code>.
related: [FreeLibrary, LdrLoadDll, LdrGetProcedureAddress]
pitfalls:
  - "Undocumented: not officially guaranteed by Microsoft. Behavior can change between Windows versions. The documented replacement is FreeLibrary."
  - "It only decrements the count — if it was loaded from elsewhere too, the DLL stays in memory. A pinned DLL will not unload even when the count reaches zero."
  - "Do not call it from inside DllMain. The loader lock is held then, so it can deadlock. Continuing to call function pointers into an unloaded DLL will also crash."
keywords: [undocumented, ntdll, ldr, dll unload, refcount, loader]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrUnloadDll(
  PVOID BaseAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | Base address of the DLL to unload. From `LdrLoadDll`, or an `HMODULE` cast to it |

Each `LdrLoadDll` call increments the count by one and each call to this API decrements it by one. Keep them balanced — decrementing too much can remove a DLL someone else is using.

## Values

**[Return value Values →](/gwapi/en/api/ldrunloaddll/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. Not the same as a Win32 error code |
| `HMODULE` | Handle to a loaded DLL/exe. In reality it is just its starting address in memory |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Count decremented. If it reached zero, the DLL has also been removed |
| 0xC000000D STATUS_INVALID_PARAMETER | BaseAddress is not a loaded module |
| 0xC0000001 STATUS_UNSUCCESSFUL | Failed for some other reason |

Windows version note — it has existed since NT 3.1, but because it is undocumented Microsoft does not guarantee its behavior will not change. Details of reference-count handling and pinned-module behavior can differ between versions. Because it works while holding the loader lock, in a multithreaded program this API can sometimes have to wait. For normal programming, use the documented `FreeLibrary`.

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrUnloadDll)(PVOID);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrUnloadDll pUnload =
    (PFN_LdrUnloadDll)GetProcAddress(hNtdll, "LdrUnloadDll");

/* base was obtained from LdrLoadDll */
NTSTATUS st = pUnload(base);
if (!NT_SUCCESS(st))
    printf("fail: 0x%08lX\n", st);
```
