---
name: GlobalAlloc
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  A memory allocation method left over from the old 16-bit Windows era. New code no longer needs it.
why_use: >-
  Old APIs such as clipboard data and DDE ask for an HGLOBAL, so it is used only for those. For ordinary memory, use HeapAlloc.
related: [HeapAlloc, LocalAlloc]
pitfalls:
  - "Allocated with GMEM_MOVEABLE, you do not get a pointer directly — you must lock it with GlobalLock before use. Do not use it in new code."
keywords: [global, alloc, legacy, clipboard, hglobal]
last_updated: "2026-12-30"
---

## Prototype

```c
HGLOBAL GlobalAlloc(
  UINT   uFlags,
  SIZE_T dwBytes
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| uFlags | <span class="sal sal-in">[in]</span> | `GMEM_FIXED` = give a pointer directly, `GMEM_MOVEABLE` = a movable block (must be locked), `GMEM_ZEROINIT` = fill with zeros |
| dwBytes | <span class="sal sal-in">[in]</span> | Size (bytes) |

## Values

**[uFlags (GMEM_*) Values →](/gwapi/en/api/globalalloc/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SIZE_T` | Integer for memory sizes. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `UINT` | 32-bit unsigned integer |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |

## Return value

An HGLOBAL handle; NULL + GetLastError() on failure. Release it with `GlobalFree`.

## Example

```c
/* The pattern used for the clipboard */
HGLOBAL h = GlobalAlloc(GMEM_MOVEABLE, len + 1);
char *p = GlobalLock(h);
memcpy(p, text, len + 1);
GlobalUnlock(h);
SetClipboardData(CF_TEXT, h);   /* ownership has passed to the clipboard */
```
