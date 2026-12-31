---
name: GetFileType
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Tells you what type a handle is — a disk file, a console, or a pipe.
why_use: >-
  Commonly used to tell whether stdout goes to a console or is redirected into a file, for example to decide whether to output colored text.
related: [CreateFileW, GetStdHandle, ReadFile, CloseHandle]
pitfalls:
  - "FILE_TYPE_UNKNOWN (0) does not always mean an error — if GetLastError() is NO_ERROR (0), the type really is unknown; only another value means an error. Call SetLastError(0) before calling."
  - "FILE_TYPE_REMOTE (0x8000) is not a type of its own; it is a flag OR-ed with another value. For example 0x8001 = a remote disk file."
keywords: [file type, console, redirect, pipe]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetFileType(
  HANDLE hFile
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle to check (file/pipe/console) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### FILE_TYPE_* values

| Name | Hex | Meaning |
|---|---|---|
| `FILE_TYPE_UNKNOWN` | `0x0000 (0)` | Unknown (or an error — check GetLastError) |
| `FILE_TYPE_DISK` | `0x0001 (1)` | Disk file |
| `FILE_TYPE_CHAR` | `0x0002 (2)` | Character device — console, printer, serial port |
| `FILE_TYPE_PIPE` | `0x0003 (3)` | Pipe (named/anonymous) or socket-like |
| `FILE_TYPE_REMOTE` | `0x8000` | Flag — something on the network (OR-ed with another value) |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "use this one". Different types cannot be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |
| **Redirect** | Sending output into a file/pipe instead of the console (for example `app.exe > out.txt`) |

## Return value

Returns a `FILE_TYPE_*` value. Only `FILE_TYPE_UNKNOWN` + `GetLastError() != 0` means failure.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
DWORD t = GetFileType(hOut);
if (t == FILE_TYPE_CHAR) printf("console - colors OK\n");
else if (t == FILE_TYPE_DISK) printf("redirected to file\n");
else if (t == FILE_TYPE_PIPE) printf("piped\n");
```
