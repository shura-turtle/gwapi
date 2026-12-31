---
name: FreeEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Frees an environment block obtained with GetEnvironmentStringsW.
  The acquiring API and the freeing API must be used as a pair.
why_use: >-
  The block is memory allocated by Windows, so not freeing it is a memory leak.
  Just free it as soon as you have finished reading the list.
related: [GetEnvironmentStringsW, DestroyEnvironmentBlock]
pitfalls:
  - "Only free a block that came from GetEnvironmentStringsW. For a block from CreateEnvironmentBlock, use DestroyEnvironmentBlock — mixing them up can crash."
  - "Do not read or free a block again after freeing it."
keywords: [environment strings, free, free block, FreeEnvironmentStrings]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FreeEnvironmentStringsW(
  LPWCH lpszEnvironmentBlock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszEnvironmentBlock | <span class="sal sal-in">[in]</span> | LPWCH | Address of the block returned by GetEnvironmentStringsW |

## Values

There are no flag values. What you need to know is which API frees which block.

### Which API frees which block type

| Where the block came from | API to free it with |
|---|---|
| `GetEnvironmentStringsW` | `FreeEnvironmentStringsW` (this page) |
| `CreateEnvironmentBlock` | `DestroyEnvironmentBlock` |
| Your own `malloc` / `new` | `free` / `delete` |

## Terms

| Term | Explanation |
|---|---|
| `LPWCH` | Address of a Unicode string (2 bytes per character). Here, the address of the environment block |
| `BOOL` | True/false value. `TRUE` = freed, `FALSE` = failure |
| **Memory leak** | Forgetting to give back memory you took |

## Return value

`TRUE` on success, `FALSE` on failure.

## Example

```c
LPWCH block = GetEnvironmentStringsW();
if (block) {
    /* ... read and use the block ... */
    FreeEnvironmentStringsW(block);
    block = NULL;
}
```
