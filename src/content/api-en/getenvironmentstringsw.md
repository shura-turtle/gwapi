---
name: GetEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets all of the current process's environment variables as one block.
  PATH, TEMP, and the rest all come in a single chunk.
why_use: >-
  You can read variables one by one with GetEnvironmentVariableW, but
  to list them all, or to give a child process a modified environment,
  taking the whole block is easier.
related: [FreeEnvironmentStringsW, CreateEnvironmentBlock, GetEnvironmentVariableW]
pitfalls:
  - "Do not modify the returned block (treat it as read-only). To modify it, copy it into your own buffer first."
  - "Free it after use with FreeEnvironmentStringsW. Do not destroy it with DestroyEnvironmentBlock — that is only for CreateEnvironmentBlock."
  - "The block may contain hidden entries starting with '=' (for example =C:=C:\\path — the current folder of each drive). You may skip them when listing."
keywords: [environment strings, env block, environment variable list, GetEnvironmentStrings]
last_updated: "2026-12-30"
---

## Prototype

```c
LPWCH GetEnvironmentStringsW(void);
```

## Parameters

No parameters. Just call it and you get the address of the current process's environment block.

## Values

There are no flag values. What matters is understanding the block's format.

### The double-null block format

```text
PATH=C:\Windows\system32;C:\Windows\0
TEMP=C:\Users\broo\AppData\Local\Temp\0
USERNAME=broo\0
\0            <- empty string = end of block
```

- Each variable is a Unicode string in `name=value` form, ending with a single `\0`.
- At the end of the block there is one more `\0` — two nulls in a row (double-null) means it is finished.
- So when looping, check "is the string empty?" and stop.

## Terms

| Term | Explanation |
|---|---|
| `LPWCH` | Address of a Unicode string (W = wide, 2 bytes per character). Here it points to the first string in the block |
| **Environment variable** | Name=value pairs that programs read and use. `PATH`, `TEMP`, `USERNAME`, etc. |
| **Double-null** | `\0\0` — the marker that a list of strings is finished. The end of a single string is just one `\0` |
| **NULL** | The value 0, meaning nothing. Returned on failure |

## Return value

The address of the block on success, `NULL` on failure. Free it after use with `FreeEnvironmentStringsW`.

## Example

```c
LPWCH block = GetEnvironmentStringsW();
if (!block) { printf("fail: %lu\n", GetLastError()); return 1; }
for (LPWCH p = block; *p; p += wcslen(p) + 1) {
    wprintf(L"%s\n", p);   /* one name=value per line */
}
FreeEnvironmentStringsW(block);
```
