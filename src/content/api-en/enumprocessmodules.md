---
name: EnumProcessModules
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the list of handles of all modules (exe + DLLs) loaded in a
  process. From Windows 7 onward it also exists in kernel32.dll under
  the name K32EnumProcessModules.
why_use: >-
  Used to know which DLLs are in a target process, and to find a
  module's base address. The basics for injectors/debuggers.
related: [EnumProcesses, GetModuleBaseNameW, OpenProcess, CreateToolhelp32Snapshot]
pitfalls:
  - "cb and lpcbNeeded are byte counts. If lpcbNeeded is bigger than cb, the array is not enough; take a bigger one and call again."
  - "If a 64-bit process wants to look at a 32-bit process's modules, you have to use LIST_MODULES_ALL in EnumProcessModulesEx. With this API the list is incomplete/fails."
  - "The first module in the list is normally the exe itself."
keywords: [enum modules, K32EnumProcessModules, dll list, module list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumProcessModules(
  HANDLE  hProcess,
  HMODULE *lphModule,
  DWORD   cb,
  LPDWORD lpcbNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | The process handle. Needs `PROCESS_QUERY_INFORMATION \| PROCESS_VM_READ` access |
| lphModule | <span class="sal sal-out">[out]</span> | HMODULE* | The array to receive the module handles |
| cb | <span class="sal sal-in">[in]</span> | DWORD | The array size (bytes) |
| lpcbNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | The address where the needed byte count is returned |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### dwFilterFlag — LIST_MODULES_*

| Name | Hex | Meaning |
|---|---|---|
| `LIST_MODULES_DEFAULT` | `0x0 (0)` | Default |
| `LIST_MODULES_32BIT` | `0x1 (1)` | 32-bit modules |
| `LIST_MODULES_64BIT` | `0x2 (2)` | 64-bit modules |
| `LIST_MODULES_ALL` | `0x3 (3)` | All |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hProcess`** — a process handle. Where you get it: OpenProcess / CreateProcessW (NtOpenProcess for NT). Access needed: only within the requested PROCESS_* access — for example PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Not the file/process itself — a number that says "I will use this thing". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `HMODULE` | The handle of a loaded DLL/exe. In reality it is just its starting address in memory |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the answer number there |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |

## Return value

On success `TRUE`. The module count is `lpcbNeeded / sizeof(HMODULE)`. On failure `FALSE` + `GetLastError()` — with insufficient access, most often `ERROR_ACCESS_DENIED` (5).

## Example

```c
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ,
                       FALSE, pid);
if (!h) return 1;
HMODULE mods[256];
DWORD needed;
if (EnumProcessModules(h, mods, sizeof(mods), &needed)) {
    DWORD count = needed / sizeof(HMODULE);
    printf("%lu modules, exe base = %p\n", count, (void*)mods[0]);
}
CloseHandle(h);
```


## Malicious usage

**Attacker view** — **Technique — Process / Module Discovery (MITRE ATT&CK T1057, T1518 Software Discovery).** Because `EnumProcessModules` returns the list of DLLs loaded in a process, malware can check whether a security DLL is in the target process, whether a module it injected has arrived, or which DLL version is present. Looking at its own process's module list to check whether an analysis tool's DLL is present is also an anti-analysis method.

**Defender view** — There is no direct event log, so in EDR API telemetry you watch for a process going through another process's module list. In Sysmon Event ID 10 (ProcessAccess), entering many processes in a row with query rights is a discovery pattern.

Defense — Enable EDR behavior detection and alert on injection following module enumeration.
