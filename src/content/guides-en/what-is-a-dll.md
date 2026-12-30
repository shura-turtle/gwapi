---
title: "What is a DLL"
description: "A DLL is a library file full of code that many programs can share. Most Windows APIs live in DLLs like kernel32.dll, user32.dll, and ntdll.dll."
---

**A DLL is a library file full of code.** Many programs can share it. Most Windows APIs live inside DLLs — kernel32.dll, user32.dll, ntdll.dll, and so on.

## Think of it this way

Like a book in a library — instead of writing everything itself, a program borrows the book it needs. And one book can be read by many people at the same time.

## The key points

| Item | Meaning |
|---|---|
| kernel32.dll | File, process, and memory APIs |
| user32.dll | Window, message, and UI APIs |
| ntdll.dll | The lowest-level NT APIs |
| Export | A function the DLL offers to the outside |
| Load | Loading a DLL into a process |

## Things to know

- When a program starts, Windows automatically loads the DLLs it needs.
- You can also load one yourself with LoadLibraryW, and find a function's address with GetProcAddress.
- DLL injection means forcing your own DLL into another process — the basis of techniques used by cheats and antivirus software.

## Related APIs

[LoadLibraryW](/gwapi/en/api/loadlibraryw/) · [GetProcAddress](/gwapi/en/api/getprocaddress/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
