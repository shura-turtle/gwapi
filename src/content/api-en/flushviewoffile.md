---
name: FlushViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Forces data written into mapped memory to be written into the file now —
  the mapping version of FlushFileBuffers.
why_use: >-
  When data written through memory must not be lost in a power failure,
  or when another process will read it from the file.
related: [MapViewOfFile, UnmapViewOfFile, FlushFileBuffers]
pitfalls:
  - "Calling this alone does not guarantee the data is really on disk — to be sure, also call FlushFileBuffers on the file handle."
  - "It is slow; don't call it repeatedly in a loop."
keywords: [flush view, msync, mapping, disk]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FlushViewOfFile(
  LPCVOID lpBaseAddress,
  SIZE_T  dwNumberOfBytesToFlush
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBaseAddress | <span class="sal sal-in">[in]</span> | LPCVOID | Address inside the view you want to flush |
| dwNumberOfBytesToFlush | <span class="sal sal-in">[in]</span> | SIZE_T | Number of bytes. 0 means the whole view |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Success |
| `FALSE` | `0x0` | Failure |
| `ERROR_INVALID_ADDRESS` | `0x1E7 (487)` | Invalid address |

## Terms

| Term | Explanation |
|---|---|
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not change it |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
p[0] = 0x41;
FlushViewOfFile(p, 0);      /* write it into the file */
UnmapViewOfFile(p);
```
