---
title: "Conventions: Ownership — Who Closes What"
description: "Who closes a handle — CloseHandle/DeleteObject/RegCloseKey/closesocket, double-close and leaks, and the RAII pattern."
---

**Everything Windows hands you has an "owner" — the owner hands it back when done, and nobody else closes it.** This is called ownership. The [handle guide](/gwapi/en/guides/what-is-a-handle/) covers what a handle is; this guide is "how do I close each thing, and what must I not close".

## Think of it this way

It's like borrowing a book from a library — the borrower returns it. Don't return it and the fines pile up (a leak). Try to return a book that's already returned and the records get tangled (double-close). Return someone else's book for them and they end up in trouble. And some books can only be read inside the library — you can't take them out, and there's nothing to return (a borrowed handle).

## How to close each thing

| What you got | How to close it | Note |
|---|---|---|
| File / process / thread / mutex / event / token handle | [CloseHandle](/gwapi/en/api/closehandle/) | Most things are this |
| Registry key (HKEY) | [RegCloseKey](/gwapi/en/api/regclosekey/) | Not CloseHandle |
| Socket (SOCKET) | [closesocket](/gwapi/en/api/closesocket/) | Not a handle — Winsock's own thing |
| GDI object (pen/brush/font/bitmap/region) | [DeleteObject](/gwapi/en/api/deleteobject/) | Don't delete while it's selected into a DC — take it out first |
| A DC you created | [DeleteDC](/gwapi/en/api/deletedc/) | If you borrowed it with [GetDC](/gwapi/en/api/getdc/), it's [ReleaseDC](/gwapi/en/api/releasedc/) |
| Service handle | [CloseServiceHandle](/gwapi/en/api/closeservicehandle/) | The SCM handle is this too |
| The handle from FindFirstFileW | FindClose | Not CloseHandle — careful |
| The HMODULE from LoadLibraryW | [FreeLibrary](/gwapi/en/api/freelibrary/) | Bring the count back down the same number of times you raised it |
| HeapAlloc / VirtualAlloc memory | [HeapFree](/gwapi/en/api/heapfree/) / [VirtualFree](/gwapi/en/api/virtualfree/) | The way you asked and the way you give back must pair up — don't HeapFree a malloc |
| FormatMessageW (ALLOCATE_BUFFER) text | LocalFree | Windows allocated it — you free it |
| BCrypt algorithm / key handle | [BCryptCloseAlgorithmProvider](/gwapi/en/api/bcryptclosealgorithmprovider/) / BCryptDestroyKey | Not CloseHandle |

## Things not to close — borrowed handles

- [GetCurrentProcess](/gwapi/en/api/getcurrentprocess/) / GetCurrentThread — pseudo-handles (fake); nothing to close
- [GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) — borrowed; don't FreeLibrary it (you only own what you loaded with LoadLibraryW)
- Predefined registry keys like `HKEY_CURRENT_USER` — don't RegCloseKey them
- GDI objects from `GetStockObject` — don't DeleteObject them
- A window handle (HWND) — not closed with CloseHandle; to destroy the window, DestroyWindow

The other way round, [CreateProcessW](/gwapi/en/api/createprocessw/) gives you both a process handle and a thread handle in `PROCESS_INFORMATION` — **you own both, and you close both**. Forgetting the thread handle is common. Closing only closes the ticket — the process keeps running.

## Double-close and leaks — the two dangers

**Leak:** leave things unclosed and handles pile up. Windows cleans everything up when the program exits, but in a long-running program (like a service) handles run out and nothing more can be opened.

**Double-close:** closing an already-closed handle is more dangerous. The handle number may already have been reused for another file/process, so **you can end up closing someone else's thing**. That's why setting the variable back to `NULL` after closing is a good habit.

## RAII — how to never forget to close

In C++, if you put the handle inside an object, the destructor closes it automatically when the scope exits — this is called RAII. Wherever you return from, and even if an exception is thrown, it's already closed.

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

## Things to know

- Each API page states "what to close it with when you're done" — whenever you read an opening API, look for that first.
- If a function returns a handle, the caller is the owner. If you receive one as a parameter, you're not the owner — don't close it (unless the contract says otherwise).
- A handle duplicated with [DuplicateHandle](/gwapi/en/api/duplicatehandle/) is owned separately — closing the original doesn't affect the copy, and the copy must be closed separately too.

## Related

[What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Heap](/gwapi/en/guides/what-is-heap/) · [CloseHandle](/gwapi/en/api/closehandle/) · [RegCloseKey](/gwapi/en/api/regclosekey/) · [closesocket](/gwapi/en/api/closesocket/) · [DeleteObject](/gwapi/en/api/deleteobject/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
