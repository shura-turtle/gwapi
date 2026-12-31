---
title: "Conventions: Two-Call Buffer Pattern"
description: "Ask size with NULL/0, allocate, call again. ERROR_MORE_DATA and the size-grows race."
---

**Size unknown in advance → call twice: ask needed size, allocate, call again to get data.** ([Buffer basics](/gwapi/en/guides/what-is-a-pointer/).) Windows never writes past your buffer; it reports what's needed.

| Shape | Size comes from | Example |
|---|---|---|
| Call with NULL/0 | Return value | [ExpandEnvironmentStringsW](/gwapi/en/api/expandenvironmentstringsw/), [GetEnvironmentVariableW](/gwapi/en/api/getenvironmentvariablew/) |
| Too small → ERROR_MORE_DATA | Error + out parameter | [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/) |
| Reports bytes written | cbNeeded == buffer size = may be full | [EnumProcesses](/gwapi/en/api/enumprocesses/) |

Some APIs ([GetWindowTextW](/gwapi/en/api/getwindowtextw/)) truncate to fit; a separate size API may exist. The API page states the shape.

```c
// Pattern: ask the size -> allocate -> call again (loop if it grew)
DWORD cbData = 0;
LSTATUS st = RegQueryValueExW(hk, L"Path", NULL, NULL,
                              NULL, &cbData);   // 1) ask the size
if (st == ERROR_SUCCESS) {
    BYTE *buf = (BYTE *)malloc(cbData);
    st = RegQueryValueExW(hk, L"Path", NULL, NULL,
                          buf, &cbData);        // 2) actually get it
    if (st == ERROR_MORE_DATA) {
        // the value grew in between — allocate again with the new cbData
    }
    free(buf);
}

// EnumProcesses — cbNeeded tells you whether the buffer filled up
DWORD cbNeeded = 0;
DWORD *pids = NULL;
DWORD cbPids = 0;
do {
    cbPids = cbNeeded ? cbNeeded * 2 : 1024 * sizeof(DWORD);
    pids = (DWORD *)realloc(pids, cbPids);
    if (!EnumProcesses(pids, cbPids, &cbNeeded)) break;
} while (cbNeeded >= cbPids);   // still full? call again, bigger
```

## Race: size can grow

Between asking and getting, data can grow (registry value, new processes). Second call can still return `ERROR_MORE_DATA` / `ERROR_INSUFFICIENT_BUFFER` — **loop with the new size**; two calls don't guarantee success. Allocating extra (e.g. double) cuts loop trips.

- `cch` = characters, `cb` = bytes. Unicode: 1 char = 2 bytes. ([Hungarian](/gwapi/en/guides/conventions-hungarian/))
- Text usually needs +1 for the ending 0; API page says if included.
- Size-asking call "failing" with ERROR_MORE_DATA is normal ([errors](/gwapi/en/guides/conventions-errors/)).
- Free your buffer ([ownership](/gwapi/en/guides/conventions-ownership/)).
- Reverse pattern: [FormatMessageW](/gwapi/en/api/formatmessagew/) `FORMAT_MESSAGE_ALLOCATE_BUFFER` — Windows allocates, you LocalFree.

## Related

[RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/) · [EnumProcesses](/gwapi/en/api/enumprocesses/) · [GetWindowTextW](/gwapi/en/api/getwindowtextw/) · [ExpandEnvironmentStringsW](/gwapi/en/api/expandenvironmentstringsw/) · [What is Pointer / Buffer](/gwapi/en/guides/what-is-a-pointer/) · [Conventions: Error Handling](/gwapi/en/guides/conventions-errors/)
