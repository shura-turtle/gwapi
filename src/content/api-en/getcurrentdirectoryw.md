---
name: GetCurrentDirectoryW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Returns the current process's current directory — the folder relative paths are based on.
why_use: >-
  Checking why a relative path landed where it did, and for logging.
related: [SetCurrentDirectoryW, GetFullPathNameW, SearchPathW]
pitfalls:
  - "There is one current directory per process, shared by all threads — change it in one place and everywhere else follows."
  - "If the buffer is too small, it returns the required size."
keywords: [current directory, cwd, working directory, GetCurrentDirectoryA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetCurrentDirectoryW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of lpBuffer, in characters |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the current directory path |

## Values

**[Return value Values →](/gwapi/en/api/getcurrentdirectoryw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |

## Return value

On success, the path length without `\0`. If the buffer is too small, the required size including `\0`. `0` on failure.

## Example

```c
WCHAR cwd[MAX_PATH];
if (GetCurrentDirectoryW(MAX_PATH, cwd)) wprintf(L"cwd: %s\n", cwd);
```

## Malicious usage

**Attacker view** — If the current directory is a user-controlled folder such as Downloads, programs that look up DLLs/programs by relative name can load a planted fake (binary planting).

**Defender view** — Defense — use full paths instead of relative ones, and never trust the current directory.
