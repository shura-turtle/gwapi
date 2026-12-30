---
name: DebugBreak
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Deliberately stops your own program at that spot. If a debugger is
  attached, the debugger stops and shows that spot. It is like having a
  breakpoint pre-placed in the code.
why_use: >-
  You put it in places where you think "when we reach here, I want to stop
  and look". If no debugger is attached it causes an exception and the
  program can crash, so it is only used in debug builds.
related: [IsDebuggerPresent, OutputDebugStringW, WaitForDebugEvent]
pitfalls:
  - "Without a debugger, nobody catches EXCEPTION_BREAKPOINT, so the program stops (it asks for a JIT debugger, or crashes). Be careful it does not remain in a release build."
  - "Internally it runs the int3 instruction (0xCC). So when reverse engineering, if you see 0xCC bytes you can guess they are breakpoint/debug spots."
keywords: [breakpoint, int3, stop, EXCEPTION_BREAKPOINT]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID DebugBreak(
  VOID
);
```

## Parameters

There are no parameters. As soon as you call it, it stops at that spot.

## Terms

| Term | Explanation |
|---|---|
| `VOID` | Means nothing is given / nothing is returned |
| **int3** | A CPU instruction (byte value 0xCC). Running it causes a breakpoint exception |
| **JIT debugger** | A debugger Windows offers to launch when a crash happens, asking "open with a debugger?" |

## Return value

Returns nothing. If the debugger allows it to continue, execution resumes from the next instruction.

## Example

```c
if (value < 0) {
    /* a situation that should not happen — if a debugger is present, stop and look here */
    if (IsDebuggerPresent())
        DebugBreak();
}
```
