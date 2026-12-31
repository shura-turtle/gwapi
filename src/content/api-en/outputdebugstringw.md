---
name: OutputDebugStringW
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Sends a line of text to the debugger. It appears in the debugger's output
  window. It is the simplest way to output a log for programs
  with no console.
why_use: >-
  You cannot use printf in window programs and services.
  If you send text with this API, you can view it from a debugger (or a tool like DebugView).
  If there is no debugger, the text simply disappears and
  does not affect the program.
related: [IsDebuggerPresent, DebugBreak, WaitForDebugEvent]
pitfalls:
  - "If no debugger is attached, nothing appears and no error occurs either. If you wonder 'why can't I see it', first check whether a debugger is attached."
  - "Very long strings tend to get truncated. Send short lines one at a time; only adding \n at the end moves to the next line."
  - "If it is left in a release build, internal information can leak. Reverse engineers use these strings as clues."
keywords: [debug log, OutputDebugStringA, DebugView, send text]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID OutputDebugStringW(
  LPCWSTR lpOutputString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpOutputString | <span class="sal sal-in">[in]</span> | LPCWSTR | The Unicode string to send. E.g. `L"step 1 done\n"` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related

| Name | Hex | Meaning |
|---|---|---|
| `OUTPUT_DEBUG_STRING_EVENT` | `0x8 (8)` | The event code the debugger receives |
| `DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | Used as an exception code |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). The API only reads it, it does not change it |
| `VOID` | Means it returns nothing |
| **DebugView** | A Sysinternals tool that captures and shows these strings without attaching a debugger |

## Return value

It returns nothing. If a debugger is present, it arrives there as an `OUTPUT_DEBUG_STRING_EVENT`.

## Example

```c
WCHAR buf[128];
wsprintfW(buf, L"pid=%lu step=%d\n", GetCurrentProcessId(), step);
OutputDebugStringW(buf);
```
