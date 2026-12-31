---
name: CreateProcessW
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Starts a new program. It runs an exe file, which becomes a new process.
  The parent gets back handles to the child and to its first thread.
why_use: >-
  Used to run another program from your own. More control than
  ShellExecute — command line, working directory, starting suspended, and
  so on can all be set.
related: [OpenProcess, TerminateProcess, WaitForSingleObject, GetExitCodeProcess, ResumeThread]
pitfalls:
  - "lpCommandLine must be passed as a writable buffer. Passing a string literal (L\"notepad.exe\") directly can crash — the W version may rewrite the command line."
  - "Zero STARTUPINFOW and PROCESS_INFORMATION first. Do not forget to put sizeof(STARTUPINFOW) in the cb field."
  - "Close both returned handles, hProcess and hThread, with CloseHandle. Not closing them leaks handles."
keywords: [create process, run, spawn, exe, open program, child process]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessW(
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
  LPSECURITY_ATTRIBUTES lpProcessAttributes,
  LPSECURITY_ATTRIBUTES lpThreadAttributes,
  BOOL                  bInheritHandles,
  DWORD                 dwCreationFlags,
  LPVOID                lpEnvironment,
  LPCWSTR               lpCurrentDirectory,
  LPSTARTUPINFOW        lpStartupInfo,
  LPPROCESS_INFORMATION lpProcessInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Path of the exe to run. With `NULL`, the first word of the command line is taken as the exe |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | The whole command line. Must be a writable buffer |
| lpProcessAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |
| bInheritHandles | <span class="sal sal-in">[in]</span> | BOOL | Whether your handles are inherited by the child. Normally `FALSE` |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_SUSPENDED` starts with the thread paused, `CREATE_NEW_CONSOLE` gives a new console |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment variables. `NULL` inherits the parent's |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The child's working directory. `NULL` means the parent's |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Startup information such as how the window is shown. The `cb` field must be filled in |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | Receives the results — hProcess, hThread, PID, TID |

## Values

**[dwCreationFlags (CREATE_*), STARTUPINFOW.dwFlags (STARTF_*), STARTUPINFOW.wShowWindow (SW_*) values →](/gwapi/en/api/createprocessw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a big enough buffer in advance |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; too small and data is cut off / overflows |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |
| **TID** | Thread ID, the number of each thread |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

`TRUE` on success, with the handles and PID in `lpProcessInformation`. `FALSE` + `GetLastError()` on failure. A missing file often gives `ERROR_FILE_NOT_FOUND` (2).

## Example

```c
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi = {0};
WCHAR cmd[] = L"notepad.exe C:\\test.txt";
if (!CreateProcessW(NULL, cmd, NULL, NULL, FALSE, 0,
                    NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
WaitForSingleObject(pi.hProcess, INFINITE); /* wait until it closes */
CloseHandle(pi.hThread);
CloseHandle(pi.hProcess);
```

## Malicious usage

**Attacker view** — Creating a process is normal in itself, but attackers use masquerading (T1036) — opening a process with a legitimate name/path; process hollowing (T1055.012) — opening a legitimate process with CREATE_SUSPENDED and replacing the code inside; and the parent PID spoofing concept — making a process that is not the real parent appear as the parent to deceive the process tree.

**Defender view** — Sysmon Event 1 (ProcessCreate) records the image path, command line, parent image, and hashes — unusual parent-child relationships (for example Office spawning PowerShell), running with a system name from a user folder, and cross-process writes following suspended creation are the signals.

Defense — write rules watching Sysmon 1 for parent-child anomalies and masquerading paths.
