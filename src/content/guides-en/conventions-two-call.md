---
title: "Conventions: Two-Call Buffer Pattern"
description: "Call with NULL/0 to ask the size -> allocate -> call again, ERROR_MORE_DATA, and the size-grows race."
---

**When an API returns text or a list, you don't know the size in advance. So you call it twice — first ask "how big a buffer do I need", allocate that size, then call again to actually get it.** One of the most common patterns in WinAPI.

## Think of it this way

It's like buying a box to ship something — you measure the item first, then choose the box. Guess and buy too small and it won't fit. Windows won't write past your buffer (that would break the program) — instead it tells you "this much is needed". (Buffer basics are in the [pointer/buffer guide](/gwapi/en/guides/what-is-a-pointer/).)

## The three shapes

| Shape | How you find out | Example API |
|---|---|---|
| Call with NULL/0 and the needed size comes back | The return value is the size | [ExpandEnvironmentStringsW](/gwapi/en/api/expandenvironmentstringsw/), [GetEnvironmentVariableW](/gwapi/en/api/getenvironmentvariablew/) |
| Buffer too small gives ERROR_MORE_DATA + the needed size | The error code and an out parameter | [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/) |
| It reports "how much I wrote" | cbNeeded == buffer size means it may have filled up | [EnumProcesses](/gwapi/en/api/enumprocesses/) |

APIs like [GetWindowTextW](/gwapi/en/api/getwindowtextw/) instead put in only what fits and cut the rest off — there's often a separate size-asking API. Which shape it is is stated on the API page.

## In code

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

## The race — the size can grow in between

The most important thing to watch — between asking the size and actually getting the data, the situation can change. A registry value grows, new processes start. So the second call can also come back with `ERROR_MORE_DATA` / `ERROR_INSUFFICIENT_BUFFER` — **looping and calling again with the new size is the correct pattern**; don't assume two calls guarantee success. Allocating a bit more than needed (for example double) means fewer trips around the loop.

## Things to know

- Check carefully whether it's `cch` (count of characters) or `cb` (count of bytes) — in Unicode text, 1 character = 2 bytes. See the [Hungarian guide](/gwapi/en/guides/conventions-hungarian/).
- For text you usually have to add +1 for the ending 0 — the API page states whether it's included.
- The size-asking call often looks like it "failed" (ERROR_MORE_DATA) — that's normal; see the [error guide](/gwapi/en/guides/conventions-errors/).
- Don't forget to free the buffer you allocated — [ownership guide](/gwapi/en/guides/conventions-ownership/).
- [FormatMessageW](/gwapi/en/api/formatmessagew/)'s `FORMAT_MESSAGE_ALLOCATE_BUFFER` is the reverse pattern — Windows allocates it itself, and you LocalFree it.

## Related

[RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/) · [EnumProcesses](/gwapi/en/api/enumprocesses/) · [GetWindowTextW](/gwapi/en/api/getwindowtextw/) · [ExpandEnvironmentStringsW](/gwapi/en/api/expandenvironmentstringsw/) · [What is Pointer / Buffer](/gwapi/en/guides/what-is-a-pointer/) · [Conventions: Error Handling](/gwapi/en/guides/conventions-errors/)
