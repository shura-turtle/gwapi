---
name: DestroyEnvironmentBlock
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Frees an environment block created with CreateEnvironmentBlock.
  The creating API and the freeing API must be used as a pair.
why_use: >-
  Because the block is memory Windows allocated, not freeing it causes a memory leak.
  You can free it as soon as the process has started — the child has received its own copy.
related: [CreateEnvironmentBlock, CreateProcessAsUserW]
pitfalls:
  - "Only free a block given by CreateEnvironmentBlock. Do not free a buffer you malloc-ed yourself, or blocks obtained from GetEnvironmentStringsW, with this (for that, FreeEnvironmentStringsW)."
  - "Freeing a block that has already been freed once can crash. After freeing, set the pointer to NULL."
keywords: [environment block, free, userenv, free block, DestroyEnvironmentBlock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DestroyEnvironmentBlock(
  LPVOID lpEnvironment
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnvironment | <span class="sal sal-in">[in]</span> | LPVOID | The address of the block CreateEnvironmentBlock returned |

## Values

This API has no flag values. What you need to know is which block is freed with which API.

### API to free with, by block type

| Where the block came from | API to free it with |
|---|---|
| `CreateEnvironmentBlock` | `DestroyEnvironmentBlock` (this page) |
| `GetEnvironmentStringsW` | `FreeEnvironmentStringsW` |
| Your own `malloc` / `new` | `free` / `delete` |

## Terms

| Term | Explanation |
|---|---|
| `LPVOID` | An address (pointer) that can point to any type. Here, the address of the environment block |
| `BOOL` | A true/false value. `TRUE` = freed, `FALSE` = failure |
| **Memory leak** | Forgetting to give back memory you took. Over time the program eats more and more memory |
| **Environment block** | A lump of memory with `name=value\0` strings laid out in a row and closed with a double-null |

## Return value

On success `TRUE`, on failure `FALSE` (for example if you give a wrong address).

## Example

```c
LPVOID env = NULL;
if (CreateEnvironmentBlock(&env, hToken, FALSE)) {
    /* ... start a process with CREATE_UNICODE_ENVIRONMENT ... */
    DestroyEnvironmentBlock(env);
    env = NULL;
}
```
