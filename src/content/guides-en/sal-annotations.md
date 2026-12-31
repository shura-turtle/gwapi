---
title: "What is [in] / [out] / [in, out] / [optional]"
description: "[in] means you fill it in, [out] means Windows fills it in. Parameter direction explained for beginners."
---

Every API page has a **Direction** column in its Parameter table. It marks the spot where beginners go wrong most often — **do you fill this parameter in before the call, or does Windows fill it in for you afterwards?** Knowing the type is not enough. Get the direction wrong and the program crashes.

## The box analogy — empty box vs filled box

Think of each parameter as a box —

- <span class="sal sal-in">[in]</span> **You hand over a filled box.** You put a note inside — "open this file, read access only" — and give it to Windows. Windows reads it and does the work; it does not change what's in the box.
- <span class="sal sal-out">[out]</span> **You hand over an empty box, and Windows fills it.** You only provide the box. After the call, the answer is sitting inside it. But you must build the box yourself first — you can't say "put it in here" without a box, that crashes.
- <span class="sal sal-inout">[in, out]</span> **Both ways.** You hand over a filled box, and Windows changes what's inside and hands it back. For example, you write "my box is this big", and Windows rewrites it to "this much was actually used".
- <span class="sal sal-optional">[optional]</span> **You may skip the box.** If you don't need it, pass `NULL`. It pairs with a direction chip — <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> means "give an empty box if you want the answer, or just pass `NULL` if you don't".
- <span class="sal sal-reserved">[reserved]</span> **Don't touch it.** Space kept for the future. Pass `NULL` (or 0) and nothing else, or you get an error.

## A real example — ReadFile

[ReadFile](/gwapi/en/api/readfile/) copies data from a file into your buffer. Read its parameters by direction —

| Parameter | Direction | What you do |
|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | You give the handle of the open file |
| lpBuffer | <span class="sal sal-out">[out]</span> | You build an empty buffer first; Windows puts the data in it |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | You say the maximum number of bytes to read |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Windows writes how many bytes were actually read. Pass `NULL` if you don't care |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Struct for async I/O. `NULL` for a normal read |

The most common beginner mistake is `lpBuffer` — assuming that handing over a pointer makes Windows allocate the space. It doesn't. <span class="sal sal-out">[out]</span> means **you allocate the space in advance**; Windows only writes into it. Pass `NULL` or a garbage address without allocating, and it crashes.

## A real example — CreateFileW is all [in]

Every parameter of [CreateFileW](/gwapi/en/api/createfilew/) is <span class="sal sal-in">[in]</span> — the file path, read or write, how to open it: you state all of it. The answer (the handle) doesn't come back through a parameter; it comes back as the return value. APIs like this are easy to think about — hand over filled boxes, take the answer from the return value.

The pattern to memorize as a pair is the <span class="sal sal-inout">[in, out]</span> size parameter, like `lpcbData` in [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/) — before the call you fill in "my buffer is this big", and after the call Windows rewrites it with "this much was actually needed". Call it without filling in the incoming value and you get a buffer-too-small error. In that same API, `lpReserved` is <span class="sal sal-reserved">[reserved]</span> — just pass `NULL`.

## Why it matters

- **Most crashes come from here.** Passing an <span class="sal sal-out">[out]</span> buffer you never allocated, or one that is too small, is the most common cause of access violations.
- **Buffer-size pairs.** An <span class="sal sal-out">[out]</span> buffer almost always has a neighbouring <span class="sal sal-in">[in]</span> parameter stating its size. Lie about that size (claim the buffer is bigger than it is) and Windows writes past the end of the buffer — memory corruption.
- **No <span class="sal sal-optional">[optional]</span>, no `NULL`.** Passing `NULL` for a parameter that isn't optional means an error or a crash. When optional is marked, you can pass `NULL` and keep things simple when you don't need it.
- **Structs you must pre-fill.** Some <span class="sal sal-inout">[in, out]</span> structs need you to fill in a field like `dwSize` first; only then does Windows fill in the rest. Skip it and the call fails.

> **Note:** Microsoft calls these marks SAL (Source-code Annotation Language). In the real headers you will see them written as `_In_`, `_Out_`, `_Inout_`, `_Out_opt_` — same meaning. gwapi shows them as <span class="sal sal-in">[in]</span> <span class="sal sal-out">[out]</span> so beginners can read them at a glance.

## Next step

Now that direction makes sense, go back and read the [ReadFile](/gwapi/en/api/readfile/) and [CreateFileW](/gwapi/en/api/createfilew/) pages — reading the Parameter table top to bottom, you can see at once "what do I give, and what does Windows give back". If pointers themselves are still unclear, read [What is a Pointer](/gwapi/en/guides/what-is-a-pointer/) first.
