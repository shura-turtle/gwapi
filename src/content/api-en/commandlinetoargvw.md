---
name: CommandLineToArgvW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  Splits a command-line string into individual arguments and returns them
  as an array of strings. The same idea as argv in C's main(argc, argv).
why_use: >-
  In window programs starting with WinMain, the command line arrives as a
  single string. Only after splitting it with this API can you use each
  argument separately. It also splits quoted ("...") paths correctly.
related: [CreateProcessW, ShellExecuteW]
pitfalls:
  - "Free the returned array with LocalFree, not free()."
  - "The first argument (argv[0]) is normally the program name/path. The real arguments start at argv[1]."
  - "Only the W version exists — there is no CommandLineToArgvA."
keywords: [command line, argv, split arguments, parse]
last_updated: "2026-12-30"
---

## Prototype

```c
LPWSTR* CommandLineToArgvW(
  LPCWSTR lpCmdLine,
  int     *pNumArgs
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCmdLine | <span class="sal sal-in">[in]</span> | LPCWSTR | The command-line string to split. Usually the result of `GetCommandLineW()` |
| pNumArgs | <span class="sal sal-out">[out]</span> | int* | Receives the number of arguments (the same as argc) |

## Terms

| Term | Explanation |
|---|---|
| **Command line** | The text that follows when a program starts. In `notepad.exe C:\test.txt`, `C:\test.txt` is an argument |
| **Argument** | Each extra piece of information given to the program |
| `LPWSTR*` | An array of pointers to Unicode strings. Use it as `argv[0]`, `argv[1]`, and so on |
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `int*` | Address of a place to put an integer. The API writes the count there |

## Return value

On success, the address of the string array, with the count in `*pNumArgs`. On failure, `NULL` + `GetLastError()`.

## Example

```c
int argc = 0;
LPWSTR *argv = CommandLineToArgvW(GetCommandLineW(), &argc);
if (argv) {
    for (int i = 0; i < argc; i++)
        wprintf(L"argv[%d] = %s\n", i, argv[i]);
    LocalFree(argv);   /* must be freed */
}
```
