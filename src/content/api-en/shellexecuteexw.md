---
name: ShellExecuteExW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  The detailed form of ShellExecuteW. All information is passed
  in a SHELLEXECUTEINFOW struct, and the result is returned
  in that same struct. The child process's handle can also be obtained.
why_use: >-
  Waiting until the launched program finishes, knowing its exit code,
  running as admin (runas) — this is used for those.
  ShellExecuteW cannot provide these.
related: [ShellExecuteW, CreateProcessW, WaitForSingleObject]
pitfalls:
  - "The struct's cbSize field must first be set to sizeof(SHELLEXECUTEINFOW). Without it, it returns FALSE."
  - "To get the process handle, SEE_MASK_NOCLOSEPROCESS must be set in fMask. The hProcess you get must be closed yourself with CloseHandle."
  - "Passing L\"runas\" as lpVerb brings up the UAC prompt box. If the user clicks No, it fails with FALSE and ERROR_CANCELLED (1223)."
keywords: [shell, runas, admin run, ShellExecuteExA, wait]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ShellExecuteExW(
  SHELLEXECUTEINFOW *pExecInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pExecInfo | <span class="sal sal-inout">[in, out]</span> | SHELLEXECUTEINFOW* | Address of the struct to fill with information. The result is also returned in it |

## Important fields of SHELLEXECUTEINFOW

| Field | Meaning |
|---|---|
| cbSize | `sizeof(SHELLEXECUTEINFOW)` — must be set |
| fMask | Extra options. `SEE_MASK_NOCLOSEPROCESS` returns the process handle |
| hwnd | Owner window. `NULL` if none |
| lpVerb | `L"open"`, `L"runas"`, etc. `NULL` means the default verb |
| lpFile | The file / URL to open |
| lpParameters | Arguments for the exe |
| lpDirectory | Working directory |
| nShow | How the window is shown — normally `SW_SHOWNORMAL` |
| hProcess | Result — handle of the launched process (only with `SEE_MASK_NOCLOSEPROCESS`) |

## Values

**[lpOperation, nShowCmd (SW_*), Return value, SHELLEXECUTEINFOW.fMask Values →](/gwapi/en/api/shellexecuteexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Struct** | A bundle collecting many pieces of information into one. Each field must be filled in |
| **UAC** | User Account Control — the confirmation box Windows shows when admin rights are requested |
| `HANDLE` | A handle issued by Windows. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
SHELLEXECUTEINFOW sei = { sizeof(sei) };
sei.fMask  = SEE_MASK_NOCLOSEPROCESS;
sei.lpVerb = L"open";
sei.lpFile = L"notepad.exe";
sei.nShow  = SW_SHOWNORMAL;
if (ShellExecuteExW(&sei)) {
    WaitForSingleObject(sei.hProcess, INFINITE); /* wait until it closes */
    CloseHandle(sei.hProcess);
} else {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — As the detailed form of ShellExecuteW that also returns the handle of the process it ran, malware uses it to run a payload and watch it, and to request running with admin rights (runas). It also pairs with using LOLBins as intermediaries (System Binary Proxy Execution, T1218), and can be an attempt to elevate privileges.

**Defender view** — Parent/child relationships and command lines in Sysmon Event 1 (ProcessCreate), and UAC prompts appearing strangely.

Defense — work with standard user rights and do not click admin prompts without checking them.
