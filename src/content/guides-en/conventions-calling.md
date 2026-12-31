---
title: "Conventions: Calling Conventions"
description: "__stdcall / __cdecl / WINAPI / CALLBACK, and why a mismatch crashes."
---

**Calling convention = agreement on argument passing and who cleans the stack.** `WINAPI`, `CALLBACK`, `__stdcall`, `__cdecl`. Disagreement = broken stack = crash. Exactly one side cleans up. ([Stack guide](/gwapi/en/guides/what-is-stack/).)

## Kinds (x86 / 32-bit)

| Convention | Cleans stack | Used where |
|---|---|---|
| __cdecl | Caller | C/C++ default; required for variadic like `printf` (only caller knows arg count) |
| __stdcall | Callee (`ret 8`) | Nearly all WinAPI |
| WINAPI | = __stdcall | API declarations: `BOOL WINAPI CreateFileW(...)` |
| CALLBACK | = __stdcall | Functions Windows calls: WndProc, EnumProc |
| __fastcall | Callee; first 2 args in ECX/EDX | Internal/compiler-optimized code |
| __thiscall | Callee; `this` in ECX | C++ methods (x86) |

## Why mismatch crashes

x86 pushes args on the stack. `__stdcall` callee already cleaned up; a caller thinking `__cdecl` cleans again → ESP wrong → return jumps to garbage. Reverse: never cleaned, piles up, breaks. Common causes: missing `CALLBACK`, wrong function-pointer cast from [GetProcAddress](/gwapi/en/api/getprocaddress/). Don't ignore compiler warnings.

## x64: only one

First 4 args in RCX, RDX, R8, R9; rest on stack; caller cleans. `__stdcall`/`__cdecl`/`__fastcall` are ignored. Still write `WINAPI`/`CALLBACK` for 32-bit builds and readability. ARM64 also has one.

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

- Functions Windows calls: exact documented shape — return type, parameters, `CALLBACK`/`WINAPI`.
- `_CreateFileW@28`: `@number` = __stdcall mark, total argument bytes.
- Force-casting function pointers bypasses compiler checks — where most mismatches start.

## Related

[What is a Callback](/gwapi/en/guides/what-is-a-callback/) · [What is Stack](/gwapi/en/guides/what-is-stack/) · [EnumWindows](/gwapi/en/api/enumwindows/) · [CreateThread](/gwapi/en/api/createthread/) · [SetWindowsHookExW](/gwapi/en/api/setwindowshookexw/)
