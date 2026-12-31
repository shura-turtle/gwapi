---
name: ShellExecuteW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  Asks the Windows Shell to open a file, folder, or URL.
  Just like double-clicking — an exe runs, a .txt opens in its associated
  program, a URL opens the browser.
why_use: >-
  You just say "open this file"; which program to open it with is
  chosen by Windows itself. Easier than CreateProcessW, but
  with less control — no child handle, and you cannot wait for it to finish.
related: [ShellExecuteExW, CreateProcessW]
pitfalls:
  - "The return value is not a handle. Greater than 32 means success; 32 and below is an error code (e.g. SE_ERR_FNF = 2, file not found). Do not forget this old rule."
  - "Microsoft recommends initializing COM on the calling thread (CoInitializeEx). Without it, some shell extensions may not work."
  - "If you want to wait or need a handle, use ShellExecuteExW with SEE_MASK_NOCLOSEPROCESS."
keywords: [shell, open file, open URL, ShellExecuteA, double click]
last_updated: "2026-12-30"
---

## Prototype

```c
HINSTANCE ShellExecuteW(
  HWND    hwnd,
  LPCWSTR lpOperation,
  LPCWSTR lpFile,
  LPCWSTR lpParameters,
  LPCWSTR lpDirectory,
  INT     nShowCmd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hwnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Owner window. `NULL` if none |
| lpOperation | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | What to do — `L"open"` (default), `L"edit"`, `L"print"`, `L"explore"`, `L"runas"` (run as admin). `NULL` means the default verb |
| lpFile | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the file / folder / URL to open |
| lpParameters | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Command-line arguments to pass if it is an exe. `NULL` if not needed |
| lpDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Working directory. `NULL` if not needed |
| nShowCmd | <span class="sal sal-in">[in]</span> | INT | How the window is shown — normally `SW_SHOWNORMAL` (1) |

## Values

**[lpOperation, nShowCmd (SW_*), Return value Values →](/gwapi/en/api/shellexecutew/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Shell** | Windows Explorer and its file-opening/managing system. This is the system that knows what to open a double-click with |
| **Verb** | The name of an action that can be done to a file — open, edit, print, etc. The same list as in the right-click menu |
| `HINSTANCE` | Normally a module handle type. In this API it is only used as a value saying success/failure |
| `HWND` | Handle of a window |
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `INT` | 32-bit integer (can be negative) |

## Return value

A value greater than 32 means success. 32 and below is an error — `SE_ERR_FNF` (2) file not found, `SE_ERR_ACCESSDENIED` (5) no permission, `SE_ERR_NOASSOC` (31) no program to open it with.

## Example

```c
/* open a URL in the browser */
HINSTANCE r = ShellExecuteW(NULL, L"open",
    L"https://example.com", NULL, NULL, SW_SHOWNORMAL);
if ((INT_PTR)r <= 32)
    printf("cannot open: %d\n", (int)(INT_PTR)r);

/* open a file with notepad */
ShellExecuteW(NULL, L"open", L"notepad.exe",
              L"C:\\test.txt", NULL, SW_SHOWNORMAL);
```

## Malicious usage

**Attacker view** — As an API that opens a file/URL with its associated program, malware uses it to run a further payload. There is also running your own code through Windows' own programs (LOLBins) as intermediaries (System Binary Proxy Execution, T1218), and it relates to tricking the user into opening something (User Execution, T1204).

**Defender view** — A strange parent process in Sysmon Event 1 (ProcessCreate), and shells or script hosts being spawned from Office/browser.

Defense — restrict which programs may run with AppLocker/WDAC and monitor LOLBin use.
