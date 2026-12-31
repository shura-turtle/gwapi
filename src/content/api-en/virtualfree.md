---
name: VirtualFree
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Releases memory taken with VirtualAlloc, or undoes the commit (decommit).
why_use: >-
  Release it after use so there is no memory leak. Decommit when you want to give RAM back from part of a large reserved space.
related: [VirtualAlloc, VirtualFreeEx]
pitfalls:
  - "With MEM_RELEASE, dwSize must be 0 and the address must be exactly the starting address VirtualAlloc returned. Otherwise it fails."
keywords: [memory, free, release, decommit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualFree(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  dwFreeType
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | The address to release |
| dwSize | <span class="sal sal-in">[in]</span> | Size. With `MEM_RELEASE` you must pass only 0 |
| dwFreeType | <span class="sal sal-in">[in]</span> | `MEM_RELEASE` = release everything, `MEM_DECOMMIT` = undo only the commit; the reserve stays |

## Values


### dwFreeType — MEM_* values

| Name | Hex | Meaning |
|---|---|---|
| `MEM_DECOMMIT` | `0x00004000` | Undoes the commit — the data is lost, the address space stays reserved |
| `MEM_RELEASE` | `0x00008000` | Gives the whole space back — reserve + commit all disappear. dwSize must be 0 |
| `MEM_COALESCE_PLACEHOLDERS` | `0x00000001` | Merges placeholders back together (combined with MEM_RELEASE) |
| `MEM_PRESERVE_PLACEHOLDER` | `0x00000002` | Leaves the placeholder in place (combined with MEM_RELEASE) |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

TRUE on success, FALSE + GetLastError() on failure.

## Example

```c
VirtualFree(mem, 0, MEM_RELEASE);   /* release everything */
/* or decommit only part of it: */
VirtualFree(mem, 4096, MEM_DECOMMIT);
```
