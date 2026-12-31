---
name: IsBadReadPtr
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  An old API that claims to check whether an address can be read. But you should not use it — Microsoft itself marks it obsolete.
why_use: >-
  Do not use it. Explained below. To check an address, use VirtualQuery, or design your code so you can trust your own data.
related: [VirtualQuery, VirtualProtect]
pitfalls:
  - "Between checking and reading, the memory can change (a race) — readable when checked, crashing when read."
  - "Touching a guard page makes the guard disappear and breaks mechanisms such as stack growth."
  - "The checking itself causes page faults and is slow, and it hides the real bug."
keywords: [bad ptr, check pointer, obsolete, do not use]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsBadReadPtr(
  const VOID *lp,
  UINT_PTR   ucb
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lp | <span class="sal sal-in">[in]</span> | The address to check |
| ucb | <span class="sal sal-in">[in]</span> | Size to check (bytes) |






## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |

## Return value

FALSE if readable (the name is backwards — "not bad"), TRUE if not.

## Why you should not use it

1. **Race condition** — between checking and actually reading, another thread can free the memory. The check succeeds but the read crashes.
2. **It breaks guard pages** — checking a place that uses a guard page, such as the stack, triggers the guard and it disappears. Later, when the stack grows, it crashes.
3. **It hides bugs** — a wrong pointer is a bug. Checking and skipping past it does not remove the bug; it makes it harder to find.
4. **It is slow** — it must touch each page to check, causing many page faults.

## What to use instead

- For pointers inside your own program — do not check; design it correctly, and fix the bug if it crashes.
- If you truly must check — look at the region state/protection with `VirtualQuery`.
- For another process's memory — just call `ReadProcessMemory`; on failure you get an error back and do not crash.
