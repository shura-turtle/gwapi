---
name: SetCurrentDirectoryW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Changes the current process's current directory. Later relative paths are all based on this folder.
why_use: >-
  Moving to the data folder at startup — though full paths are safer.
related: [GetCurrentDirectoryW, GetFullPathNameW, CreateDirectoryW]
pitfalls:
  - "It affects the whole process — changing it inside library code hurts the caller too."
  - "A missing or inaccessible folder gives `FALSE` + `GetLastError()`."
keywords: [current directory, cwd, chdir, SetCurrentDirectoryA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetCurrentDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the folder to make current |

## Values

**[Common errors Values →](/gwapi/en/api/setcurrentdirectoryw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!SetCurrentDirectoryW(L"C:\\data"))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Malware moves the current directory to its payload folder and keeps working with relative names, or leaves it in a user folder to mislead another program.

**Defender view** — Defense — audit loads that depend on the current directory and use full paths.
