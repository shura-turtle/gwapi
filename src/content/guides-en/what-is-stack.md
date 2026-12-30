---
title: "What is Stack"
description: "The stack is the pile of notes recording where each function call came from and what it is using. Each thread has its own stack."
---

**The stack is the pile of notes that records, for every function call, "where it came from and what it is using".** Each thread has its own stack. Calling a function puts a new layer on top; when the function finishes, that layer is removed.

## The stack-of-plates analogy

Like plates stacked on top of each other — the last plate put on is the first one you take (LIFO — Last In, First Out). You cannot take a plate from the middle directly. Functions work the same way: the last function called must finish before the one before it continues.

## What a stack frame is

The layer put on the stack for each function call is called a **stack frame**. Inside it are:

| Item | Meaning |
|---|---|
| Return address | The address to go back to when the function finishes |
| Local variables | Variables declared inside the function (`int x; char buf[64];`) |
| Saved registers | The previous function's values, stored for a while |
| Parameters | Some of the arguments passed to the function |

## How it works

```
call main() -> push frame
  └─ call foo() -> push another frame
       └─ call bar() -> push another frame
            bar finishes -> pop frame, look at return address, go back to foo
       foo finishes -> pop frame, go back to main
```

**RSP** (the stack pointer) points at the current top of the pile. On Windows the stack grows from high addresses down to low ones — every new frame makes RSP decrease.

## What stack overflow is

Running out of stack space. Common causes: a function that keeps calling itself without stopping (infinite recursion), or a local array that is far too big. The default stack size is only around 1 MB. On overflow, the program crashes (0xC00000FD).

## Good to know

- Local variables disappear as soon as the function finishes — returning their address to the outside is dangerous (a dangling pointer).
- Most buffer-overflow bugs start with writing past a local array on the stack — the return address can get overwritten too.
- For large data, requesting it on the heap instead of putting it on the stack is the right call.

## Related APIs

[CreateThread](/gwapi/en/api/createthread/) · [What is Heap](/gwapi/en/guides/what-is-heap/) · [What is a Thread](/gwapi/en/guides/what-is-a-thread/)
