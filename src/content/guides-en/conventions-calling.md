---
title: "Conventions: Calling Conventions"
description: "What __stdcall / __cdecl / WINAPI / CALLBACK mean, and why a mismatch crashes — explained for beginners."
---

**A calling convention is the agreement on how arguments are passed when a function is called, and who cleans up the stack afterwards.** `WINAPI`, `CALLBACK`, `__stdcall`, `__cdecl` — that's all this. If the caller and the callee disagree on the agreement, the stack breaks and it crashes.

## Think of it this way

It's like plates put on a table: who clears them after the meal? If the guest thinks "the shop will clear" and the shop thinks "the guest will clear", the plates pile up. If both clear, plates from the next table get taken too. Arguments on the stack are the same — exactly one side must clean up, precisely. (The basics are in the [stack guide](/gwapi/en/guides/what-is-stack/).)

## The kinds (this matters on x86 / 32-bit)

| Convention | Who cleans the stack | Where it's used |
|---|---|---|
| __cdecl | The caller | The C/C++ default — functions with a variable number of arguments like `printf` must be this (only the caller knows how many it sent) |
| __stdcall | The callee — like `ret 8` | Nearly all of WinAPI |
| WINAPI | Another name for __stdcall | In API declarations — `BOOL WINAPI CreateFileW(...)` |
| CALLBACK | Another name for __stdcall | Functions Windows calls back into — WndProc, EnumProc |
| __fastcall | The callee; first 2 arguments go in registers (ECX/EDX) | Some internal / compiler-optimized code |
| __thiscall | The callee; `this` goes in ECX | C++ class methods (x86) |

## Why a mismatch crashes

On x86, arguments are pushed onto the stack. A `__stdcall` function has already cleaned the stack itself when it returns. If the caller thinks it's `__cdecl` and cleans again, the stack pointer (ESP) ends up in the wrong place — the next time a return address is read, it jumps to a garbage address and crashes. The other way round, the stack is never cleaned, piles up, and breaks just the same.

The most common case is forgetting `CALLBACK` on a callback, or casting an address from [GetProcAddress](/gwapi/en/api/getprocaddress/) to the wrong function-pointer type. If the compiler warns, don't skip past it.

## On x64 there's only one

64-bit Windows has a single convention — the first 4 arguments go in registers (RCX, RDX, R8, R9), the rest on the stack, and the caller cleans up. Writing `__stdcall` / `__cdecl` / `__fastcall` is simply ignored by the compiler. But keep writing `WINAPI` / `CALLBACK` — the code then also compiles for 32-bit, and a reader can tell at a glance "this is the Windows shape". ARM64 also has just one.

## In code

```c
// A callback Windows will call — CALLBACK is required (on x86, __stdcall)
BOOL CALLBACK EnumProc(HWND hwnd, LPARAM param) {
    return TRUE;   // keep searching
}
EnumWindows(EnumProc, 0);

// A thread-start function — the WINAPI shape
DWORD WINAPI ThreadProc(LPVOID param) {
    return 0;
}
CreateThread(NULL, 0, ThreadProc, NULL, 0, NULL);

// Your own function is normally __cdecl — it can have ... like printf
int __cdecl Logf(const char *fmt, ...);
```

## Things to know

- For a function Windows will call (callback, WndProc, thread proc), write exactly the shape the documentation says — return type, parameters, and `CALLBACK`/`WINAPI` must all match.
- If a DLL function name looks like `_CreateFileW@28`, that `@number` is the mark of __stdcall — the number is the total argument bytes.
- Force-casting a function-pointer type bypasses the compiler's checking — that's where most convention mismatches start.

## Related

[What is a Callback](/gwapi/en/guides/what-is-a-callback/) · [What is Stack](/gwapi/en/guides/what-is-stack/) · [EnumWindows](/gwapi/en/api/enumwindows/) · [CreateThread](/gwapi/en/api/createthread/) · [SetWindowsHookExW](/gwapi/en/api/setwindowshookexw/)
