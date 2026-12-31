---
name: SetEnvironmentVariableW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Sets an environment variable, or deletes it.
  The A version is SetEnvironmentVariableA.
why_use: >-
  Used to pass a setting to a child process you are about to launch, or to set a flag
  inside your own program.
related: [GetEnvironmentVariableW, ExpandEnvironmentStringsW, CreateProcessW]
pitfalls:
  - "It only affects your own process and child processes launched afterwards. It does not change the parent process, other programs, or the whole system. To change it permanently, edit the registry."
  - "Passing NULL for lpValue deletes the variable. That is not the same as passing an empty string \"\"."
keywords: [set environment variable, SetEnvironmentVariableA, set env]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetEnvironmentVariableW(
  LPCWSTR lpName,
  LPCWSTR lpValue
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Variable name. Must not contain an `=` character |
| lpValue | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The new value. `NULL` deletes the variable |






## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()` — for example, if the name contains `=`, `ERROR_INVALID_PARAMETER` (87).

## Example

```c
SetEnvironmentVariableW(L"MYAPP_MODE", L"debug");

WCHAR buf[64];
DWORD n = GetEnvironmentVariableW(L"MYAPP_MODE", buf, 64);
if (n && n < 64) wprintf(L"mode=%s\n", buf);

SetEnvironmentVariableW(L"MYAPP_MODE", NULL);  /* delete */
```
