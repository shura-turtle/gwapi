---
title: "What is a DLL"
description: "A DLL is shared library code. Most Windows APIs live in DLLs like kernel32.dll, user32.dll, ntdll.dll."
---

**A DLL is a library file of code many programs share.** Most Windows APIs live in DLLs — kernel32.dll, user32.dll, ntdll.dll.

| Item | Meaning |
|---|---|
| kernel32.dll | File, process, memory APIs |
| user32.dll | Window, message, UI APIs |
| ntdll.dll | Lowest-level NT APIs |
| Export | A function the DLL offers outside |
| Load | Loading a DLL into a process |

- Windows auto-loads needed DLLs at program start.
- Load one yourself with LoadLibraryW; find a function address with GetProcAddress.
- DLL injection = forcing your DLL into another process (cheats, antivirus).

## Related APIs

[LoadLibraryW](/gwapi/en/api/loadlibraryw/) · [GetProcAddress](/gwapi/en/api/getprocaddress/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
