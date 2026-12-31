---
name: UnmapViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Unmaps a memory view mapped with MapViewOfFile.
  Afterwards that pointer must not be touched at all.
why_use: >-
  When you have finished reading/writing the file and want to release the memory.
  Every map must be unmapped once.
related: [MapViewOfFile, CreateFileMappingW, FlushViewOfFile]
pitfalls:
  - "Touching an already-unmapped pointer crashes (access violation)."
  - "If you want to be sure your writes reach disk, call FlushViewOfFile before unmapping."
keywords: [unmap, munmap, view]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnmapViewOfFile(
  LPCVOID lpBaseAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBaseAddress | <span class="sal sal-in">[in]</span> | LPCVOID | Exactly the pointer MapViewOfFile returned |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Success |
| `FALSE` | `0x0` | Failure |
| `ERROR_INVALID_ADDRESS` | `0x1E7 (487)` | The address is not valid |

## Terms

| Term | Explanation |
|---|---|
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not modify it |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a place in memory. Not the data itself, but where the data is. Like a sheet with a house address on it — the sheet is not the house |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
UnmapViewOfFile(p);
p = NULL;
```
