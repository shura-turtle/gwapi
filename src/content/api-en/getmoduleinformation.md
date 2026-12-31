---
name: GetModuleInformation
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gets the base address, size, and entry point of a module (exe or DLL)
  loaded into a process, in a MODULEINFO struct.
why_use: >-
  Used when you want to know where in memory a module starts and ends.
  Common in debuggers, memory scanners, and dump tools.
related: [EnumProcessModules, GetModuleFileNameExW, OpenProcess]
pitfalls:
  - "cb must be exactly sizeof(MODULEINFO). Give the wrong value and it returns FALSE."
  - "You can't get information for a module loaded with LOAD_LIBRARY_AS_DATAFILE."
keywords: [module, dll, base address, moduleinfo, module information]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetModuleInformation(
  HANDLE       hProcess,
  HMODULE      hModule,
  LPMODULEINFO lpmodinfo,
  DWORD        cb
);
```

You need `psapi.lib` when linking.

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process the module is in. Must include both `PROCESS_QUERY_INFORMATION` (`0x0400`) or `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`), and `PROCESS_VM_READ` (`0x0010`) |
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | The module handle. From `EnumProcessModules`. For your own process, `GetModuleHandleW(NULL)` is the exe itself |
| lpmodinfo | <span class="sal sal-out">[out]</span> | LPMODULEINFO | Address of the `MODULEINFO` struct the answer is written into |
| cb | <span class="sal sal-in">[in]</span> | DWORD | Size of the `MODULEINFO` struct — give exactly `sizeof(MODULEINFO)` |

## Values

**[Fields of the MODULEINFO struct, access rights needed on hProcess Values →](/gwapi/en/api/getmoduleinformation/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one" |
| `HMODULE` | The handle of a module (exe/DLL). Really it's the module's base address itself |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| **Module** | Each exe file or DLL file loaded into a process |
| **Base address** | The address where a module starts in memory. It can change on every run because of ASLR |
| **Entry point** | The address where code starts running |

## Return value

On success, `TRUE` with the answer in the struct. On failure, `FALSE` —
check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    MODULEINFO mi;
    HMODULE hMod = GetModuleHandleW(NULL);   /* your own exe */
    if (!GetModuleInformation(GetCurrentProcess(), hMod, &mi, sizeof(mi))) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("base = %p, size = %lu bytes, entry = %p\n",
           mi.lpBaseOfDll, mi.SizeOfImage, mi.EntryPoint);
    return 0;
}
```
