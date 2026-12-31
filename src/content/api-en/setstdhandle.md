---
name: SetStdHandle
dll: kernel32.dll
header: processenv.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Replaces the process's standard input/output/error handle with
  another handle. Child processes created later inherit the new one.
why_use: >-
  Used to redirect your own output to a file/pipe, or prepare to capture a child process's output through a pipe.
related: [GetStdHandle, CreateProcessW, GetFileType]
pitfalls:
  - "CRT printf/stdout cached the handle at startup — printf may not follow SetStdHandle. You need _dup2/freopen_s."
  - "For a child to inherit it, the handle must be inheritable (SECURITY_ATTRIBUTES bInheritHandle = TRUE)."
keywords: [console, redirect, stdin, stdout, set std handle]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetStdHandle(
  DWORD  nStdHandle,
  HANDLE hHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nStdHandle | <span class="sal sal-in">[in]</span> | DWORD | Which standard handle to replace (`STD_OUTPUT_HANDLE` etc.) |
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | The new handle to put in its place (file/pipe/console) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### nStdHandle တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `STD_INPUT_HANDLE` | `-10 (0xFFFFFFF6)` | Keyboard input (stdin) |
| `STD_OUTPUT_HANDLE` | `-11 (0xFFFFFFF5)` | Screen output (stdout) |
| `STD_ERROR_HANDLE` | `-12 (0xFFFFFFF4)` | Error output (stderr) |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hFile = CreateFileW(L"out.txt", GENERIC_WRITE,
    FILE_SHARE_READ, NULL, CREATE_ALWAYS,
    FILE_ATTRIBUTE_NORMAL, NULL);
SetStdHandle(STD_OUTPUT_HANDLE, hFile);  /* stdout -> file */
```
