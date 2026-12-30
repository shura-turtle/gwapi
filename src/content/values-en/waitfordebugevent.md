---
title: "WaitForDebugEvent Values"
api: "WaitForDebugEvent"
slug_ref: "waitfordebugevent"
---

All the values used on this page are collected here — no need to look elsewhere.

## DEBUG_EVENT.dwDebugEventCode — event types (complete)

| Name | Hex | Meaning |
|---|---|---|
| `EXCEPTION_DEBUG_EVENT` | `0x1 (1)` | An exception has occurred |
| `CREATE_THREAD_DEBUG_EVENT` | `0x2 (2)` | New thread |
| `CREATE_PROCESS_DEBUG_EVENT` | `0x3 (3)` | New process |
| `EXIT_THREAD_DEBUG_EVENT` | `0x4 (4)` | Thread has finished |
| `EXIT_PROCESS_DEBUG_EVENT` | `0x5 (5)` | Process has finished |
| `LOAD_DLL_DEBUG_EVENT` | `0x6 (6)` | A DLL has been loaded |
| `UNLOAD_DLL_DEBUG_EVENT` | `0x7 (7)` | A DLL has been unloaded |
| `OUTPUT_DEBUG_STRING_EVENT` | `0x8 (8)` | OutputDebugString text |
| `RIP_EVENT` | `0x9 (9)` | RIP (system debug) event |

## ContinueDebugEvent dwContinueStatus

| Name | Hex | Meaning |
|---|---|---|
| `DBG_CONTINUE` | `0x00010002` | Exception handled, keep going |
| `DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | Not handled — send it to the program's handler |
| `DBG_REPLY_LATER` | `0x40010001` | Reply later |
| `DBG_TERMINATE_PROCESS` | `0x40010004` | Terminate the process |
| `DBG_TERMINATE_THREAD` | `0x40010003` | Terminate the thread |
| `DBG_CONTROL_C` | `0x40010005` | Ctrl+C |
| `DBG_CONTROL_BREAK` | `0x40010008` | Ctrl+Break |
| `DBG_COMMAND_EXCEPTION` | `0x40010009` | Command exception |

## EXCEPTION_RECORD.ExceptionCode — the main ones

| Name | Hex | Meaning |
|---|---|---|
| `EXCEPTION_ACCESS_VIOLATION` | `0xC0000005` | Touched memory it has no right to touch |
| `EXCEPTION_DATATYPE_MISALIGNMENT` | `0x80000002` | Bad alignment |
| `EXCEPTION_BREAKPOINT` | `0x80000003` | Breakpoint (int3) |
| `EXCEPTION_SINGLE_STEP` | `0x80000004` | Single step / hardware breakpoint |
| `EXCEPTION_ARRAY_BOUNDS_EXCEEDED` | `0xC000008C` | Went past the array |
| `EXCEPTION_FLT_DENORMAL_OPERAND` | `0xC000008D` | Float denormal |
| `EXCEPTION_FLT_DIVIDE_BY_ZERO` | `0xC000008E` | Float divided by 0 |
| `EXCEPTION_FLT_INEXACT_RESULT` | `0xC000008F` | Float result not exact |
| `EXCEPTION_FLT_INVALID_OPERATION` | `0xC0000090` | Invalid float operation |
| `EXCEPTION_FLT_OVERFLOW` | `0xC0000091` | Float overflow |
| `EXCEPTION_FLT_STACK_CHECK` | `0xC0000092` | Float stack check |
| `EXCEPTION_FLT_UNDERFLOW` | `0xC0000093` | Float underflow |
| `EXCEPTION_INT_DIVIDE_BY_ZERO` | `0xC0000094` | Integer divided by 0 |
| `EXCEPTION_INT_OVERFLOW` | `0xC0000095` | Integer overflow |
| `EXCEPTION_PRIV_INSTRUCTION` | `0xC0000096` | Instruction needing privilege |
| `EXCEPTION_IN_PAGE_ERROR` | `0xC0000006` | Reading a page failed |
| `EXCEPTION_ILLEGAL_INSTRUCTION` | `0xC000001D` | Invalid instruction |
| `EXCEPTION_NONCONTINUABLE_EXCEPTION` | `0xC0000025` | Exception that cannot be continued |
| `EXCEPTION_STACK_OVERFLOW` | `0xC00000FD` | Stack is full |
| `EXCEPTION_INVALID_DISPOSITION` | `0xC0000026` | Invalid disposition |
| `EXCEPTION_GUARD_PAGE` | `0x80000001` | Touched a guard page |
| `EXCEPTION_INVALID_HANDLE` | `0xC0000008` | Invalid handle |
| `CONTROL_C_EXIT` | `0xC000013A` | Exited via Ctrl+C |
