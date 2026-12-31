---
title: "What is Stack"
description: "Per-thread pile of function-call frames: return address, locals. LIFO."
---

**The stack records each function call: where it came from, what it uses.** Each thread has its own. Call = push a layer; return = pop it (LIFO — last in, first out).

A **stack frame** is one call's layer:

| Item | Meaning |
|---|---|
| Return address | Where to go back when done |
| Local variables | Declared in the function (`int x; char buf[64];`) |
| Saved registers | Previous function's values |
| Parameters | Some arguments |

```
call main() -> push frame
  └─ call foo() -> push another frame
       └─ call bar() -> push another frame
            bar finishes -> pop frame, return to foo
       foo finishes -> pop frame, return to main
```

**RSP** points at the top. Windows stack grows downward: new frame → RSP decreases.

**Stack overflow:** out of stack space — infinite recursion or a huge local array. Default ~1 MB; overflow crashes (0xC00000FD).

- Locals die at return; returning their address = dangling pointer.
- Most buffer overflows overwrite a stack array — return address included.
- Large data belongs on the heap, not the stack.

## Related APIs

[CreateThread](/gwapi/en/api/createthread/) · [What is Heap](/gwapi/en/guides/what-is-heap/) · [What is a Thread](/gwapi/en/guides/what-is-a-thread/)
