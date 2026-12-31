---
name: GetModuleFileNameExW
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the full path of a module (exe/DLL) loaded in another process.
  GetModuleBaseNameW gives only the name; this gives the whole path
  including folders. From Windows 7 onward it also exists in kernel32.dll
  as K32GetModuleFileNameExW.
why_use: >-
  Use it to find which exe a process is running from and which folders its
  DLLs were loaded from. Together with EnumProcesses and
  EnumProcessModules it is the basis for building a Task Manager-style
  list.
related: [GetModuleBaseNameW, EnumProcessModules, EnumProcesses, OpenProcess]
pitfalls:
  - "Pass NULL for hModule to get just that process's exe path — no module list needed."
  - "The process handle needs PROCESS_QUERY_INFORMATION (or PROCESS_QUERY_LIMITED_INFORMATION) and PROCESS_VM_READ access. Without it you get ERROR_ACCESS_DENIED (5)."
  - "A 32-bit program cannot reliably read the modules of a 64-bit process. Build with matching bitness."
  - "If the buffer is too small the return value equals nSize and the name is cut off — take a bigger buffer and call again."
keywords: [module path, K32GetModuleFileNameExW, exe path, dll path, process name]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetModuleFileNameExW(
  HANDLE  hProcess,
  HMODULE hModule,
  LPWSTR  lpFilename,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to inspect. Source: `OpenProcess` |
| hModule | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HMODULE | Handle of the module whose path you want (from `EnumProcessModules`). Use `NULL` for just the exe |
| lpFilename | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer to receive the path |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (in characters, not bytes) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | The usual maximum path length — give a bigger buffer for long paths |
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Access right to query process information |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Limited query access — available from Vista onward |
| `PROCESS_VM_READ` | `0x0010` | Access right to read process memory |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | This error when access is insufficient |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hProcess`** — handle of a process. Source: `OpenProcess` / `CreateProcessW`. Access needed: `PROCESS_QUERY_INFORMATION | PROCESS_VM_READ`.
- **`hModule`** — handle of a DLL/module (really its starting address in memory). Source: `EnumProcessModules`. It does not need closing.
- Close `hProcess` with `CloseHandle` when done.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| `HMODULE` | Handle of a loaded DLL/exe. Really just its starting address in memory |
| `LPWSTR` | Address of a buffer for Unicode text |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Buffer** | A memory area for holding data temporarily. Its size is set in advance; too small and data is cut off or overflows |

## Return value

Returns the number of characters copied (not counting the ending `\0`). On failure `0` + `GetLastError()`. If the return value equals `nSize` the path may be cut off, so enlarge the buffer and call again.

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
#pragma comment(lib, "psapi.lib")

HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ,
                       FALSE, pid);
WCHAR path[MAX_PATH];
if (h && GetModuleFileNameExW(h, NULL, path, MAX_PATH))
    wprintf(L"exe: %s\n", path);   /* NULL = the exe itself */
if (h) CloseHandle(h);
```

## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057).** Malware takes the full exe path from the process list to tell where security tools live and which folder an injection target runs from. Defenders use the same call to catch name-alike fakes (for example an svchost.exe that is not in System32).

**Defender view** — There is no dedicated event log. In EDR API telemetry, watch for access such as `OpenProcess` (Sysmon Event ID 10) following the enumeration, as one chain.

Defense — Configure your EDR to detect the related behavior chain from discovery through to injection.
