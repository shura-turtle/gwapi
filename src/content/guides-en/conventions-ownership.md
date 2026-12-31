---
title: "Conventions: Ownership — Who Closes What"
description: "CloseHandle/DeleteObject/RegCloseKey/closesocket, double-close, leaks, RAII."
---

**Everything Windows hands you has an owner who returns it; nobody else closes it.** ([What a handle is](/gwapi/en/guides/what-is-a-handle/).)

## How to close each thing

| What | Close with | Note |
|---|---|---|
| File/process/thread/mutex/event/token handle | [CloseHandle](/gwapi/en/api/closehandle/) | Most things |
| Registry key (HKEY) | [RegCloseKey](/gwapi/en/api/regclosekey/) | Not CloseHandle |
| Socket (SOCKET) | [closesocket](/gwapi/en/api/closesocket/) | Not a handle |
| GDI object (pen/brush/font/bitmap/region) | [DeleteObject](/gwapi/en/api/deleteobject/) | Deselect from DC first |
| DC you created | [DeleteDC](/gwapi/en/api/deletedc/) | Borrowed via [GetDC](/gwapi/en/api/getdc/) → [ReleaseDC](/gwapi/en/api/releasedc/) |
| Service handle | [CloseServiceHandle](/gwapi/en/api/closeservicehandle/) | SCM handle too |
| FindFirstFileW handle | FindClose | Not CloseHandle |
| LoadLibraryW HMODULE | [FreeLibrary](/gwapi/en/api/freelibrary/) | Match the load count |
| HeapAlloc / VirtualAlloc memory | [HeapFree](/gwapi/en/api/heapfree/) / [VirtualFree](/gwapi/en/api/virtualfree/) | Must pair; don't HeapFree a malloc |
| FormatMessageW ALLOCATE_BUFFER text | LocalFree | Windows allocated, you free |
| BCrypt algorithm/key | [BCryptCloseAlgorithmProvider](/gwapi/en/api/bcryptclosealgorithmprovider/) / BCryptDestroyKey | Not CloseHandle |

## Don't close — borrowed

- [GetCurrentProcess](/gwapi/en/api/getcurrentprocess/) / GetCurrentThread pseudo-handles
- [GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) — no FreeLibrary (only LoadLibraryW results are yours)
- Predefined keys like `HKEY_CURRENT_USER` — no RegCloseKey
- `GetStockObject` GDI objects — no DeleteObject
- HWND — no CloseHandle; DestroyWindow destroys it

Reverse: [CreateProcessW](/gwapi/en/api/createprocessw/) gives process **and** thread handles in `PROCESS_INFORMATION` — close both (thread handle often forgotten). Closing doesn't kill the process.

## Leak vs double-close

**Leak:** unclosed handles pile up; exit cleans them, but long-running programs/services run out.

**Double-close:** worse — the number may be reused, so you close someone else's object. Set the variable to `NULL` after closing.

## RAII

C++: hold the handle in an object; destructor closes on scope exit, return, or exception.

```c
// C++ RAII — closes automatically when the scope exits
struct HandleCloser {
    void operator()(HANDLE h) const {
        if (h && h != INVALID_HANDLE_VALUE) CloseHandle(h);
    }
};
using UniqueHandle =
    std::unique_ptr<void, HandleCloser>;

UniqueHandle hFile(CreateFileW(L"data.txt", GENERIC_READ,
                               0, NULL, OPEN_EXISTING, 0, NULL));
if (!hFile) return 1;
// return here, throw an exception — the handle is already closed

// In C, use the goto cleanup pattern
HANDLE h = NULL;
HKEY hk = NULL;
h = CreateFileW(/* ... */);
if (h == INVALID_HANDLE_VALUE) goto done;
if (RegOpenKeyExW(HKEY_CURRENT_USER, L"Software\\App",
                  0, KEY_READ, &hk) != ERROR_SUCCESS) goto done;
/* ... do the work ... */
done:
if (hk) RegCloseKey(hk);
if (h && h != INVALID_HANDLE_VALUE) CloseHandle(h);
```

- Each API page states its closer; check it when reading an opening API.
- Returned handle = caller owns. Parameter handle = not yours, don't close (unless contract says so).
- [DuplicateHandle](/gwapi/en/api/duplicatehandle/) copy is owned separately; close it separately.

## Related

[What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Heap](/gwapi/en/guides/what-is-heap/) · [CloseHandle](/gwapi/en/api/closehandle/) · [RegCloseKey](/gwapi/en/api/regclosekey/) · [closesocket](/gwapi/en/api/closesocket/) · [DeleteObject](/gwapi/en/api/deleteobject/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
