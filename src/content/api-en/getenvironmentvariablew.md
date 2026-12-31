---
name: GetEnvironmentVariableW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Reads the value of one environment variable, for example PATH, TEMP,
  USERNAME. The A version is GetEnvironmentVariableA.
why_use: >-
  Used to change behavior without changing the program (config flags),
  and to learn system paths.
related: [SetEnvironmentVariableW, ExpandEnvironmentStringsW]
pitfalls:
  - "This only reads your own process's environment. If another process changes it, you will not see that."
  - "If the buffer is too small, the return value is the required size and the text in the buffer cannot be used. Always check the return value."
keywords: [get environment variable, GetEnvironmentVariableA, env, read path]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetEnvironmentVariableW(
  LPCWSTR lpName,
  LPWSTR  lpBuffer,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Variable name, for example `L"PATH"` (without `%`) |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Buffer that receives the value |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (in characters) |





## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value

On success, returns the number of characters in the value (not counting the terminating `\0`). If the buffer is too small, it returns the required size (including `\0`) — if that is larger than `nSize`, take a bigger buffer and call again. If the variable does not exist, `0` + `ERROR_ENV_VAR_NOT_FOUND` (203).

## Example

```c
WCHAR buf[512];
DWORD n = GetEnvironmentVariableW(L"USERNAME", buf, 512);
if (n && n < 512)
    wprintf(L"USERNAME=%s\n", buf);
else if (GetLastError() == ERROR_ENV_VAR_NOT_FOUND)
    printf("not set\n");
```
