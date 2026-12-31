---
title: "What is [in] / [out] / [in, out] / [optional]"
description: "[in] you fill it, [out] Windows fills it. Parameter direction."
---

Every API page's Parameter table has a **Direction** column: **do you fill this before the call, or does Windows fill it after?** Wrong direction = crash.

- <span class="sal sal-in">[in]</span> **You give a filled box.** Windows reads it, doesn't change it.
- <span class="sal sal-out">[out]</span> **You give an empty box, Windows fills it.** You must allocate the box first; no box = crash.
- <span class="sal sal-inout">[in, out]</span> **Both.** You fill it, Windows rewrites it. E.g. "my buffer is this big" → "this much used".
- <span class="sal sal-optional">[optional]</span> **May skip:** pass `NULL`. Pairs with direction: <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> = box if you want the answer, else `NULL`.
- <span class="sal sal-reserved">[reserved]</span> **Don't touch.** Pass `NULL` (or 0) only, else error.

## Example — ReadFile

[ReadFile](/gwapi/en/api/readfile/) copies file data into your buffer:

| Parameter | Direction | You do |
|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | Give the open file's handle |
| lpBuffer | <span class="sal sal-out">[out]</span> | Allocate empty buffer; Windows fills it |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | State max bytes to read |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Windows writes bytes read; `NULL` if unwanted |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Async I/O struct; `NULL` for normal read |

Common mistake: `lpBuffer`. Windows does **not** allocate for you — <span class="sal sal-out">[out]</span> means **you allocate in advance**, Windows only writes. `NULL`/garbage without allocating = crash.

## Example — CreateFileW is all [in]

All [CreateFileW](/gwapi/en/api/createfilew/) parameters are <span class="sal sal-in">[in]</span>: path, access, how to open. The answer (handle) comes as the return value.

Memorize the <span class="sal sal-inout">[in, out]</span> size pattern, e.g. `lpcbData` in [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/): before = "buffer this big", after = "this much needed". Not filling the incoming value = buffer-too-small error. Its `lpReserved` is <span class="sal sal-reserved">[reserved]</span>: pass `NULL`.

## Why it matters

- **Most crashes:** unallocated or too-small <span class="sal sal-out">[out]</span> buffer = access violation.
- **Size pairs:** <span class="sal sal-out">[out]</span> buffer + neighbouring <span class="sal sal-in">[in]</span> size. Overstating size → Windows writes past the end → memory corruption.
- **No <span class="sal sal-optional">[optional]</span>, no `NULL`** — error or crash.
- **Pre-fill structs:** some <span class="sal sal-inout">[in, out]</span> structs need `dwSize` set first, else the call fails.

> Microsoft calls these SAL. Headers write `_In_`, `_Out_`, `_Inout_`, `_Out_opt_` — same meaning.

Next: [ReadFile](/gwapi/en/api/readfile/), [CreateFileW](/gwapi/en/api/createfilew/). Pointers unclear? [What is a Pointer](/gwapi/en/guides/what-is-a-pointer/).
