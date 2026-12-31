---
name: GetProcessImageFileNameW
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Gets a process's exe file path — but not in C:\ form;
  it comes back in device form, like \Device\HarddiskVolume3\Windows\... The W is the Unicode version.
why_use: >-
  The old PSAPI way. For new code QueryFullProcessImageNameW is better
  (it works with the least access and gives the C:\ form directly). This API
  turns up in old code, so it's worth knowing how to read it.
related: [QueryFullProcessImageNameW, OpenProcess, GetModuleFileNameExW]
pitfalls:
  - "The returned path has no drive letter (C:). If you want the C:\\ form, you have to swap \\Device\\HarddiskVolumeN for a drive letter with QueryDosDeviceW — it's a hassle."
  - "The handle needs PROCESS_QUERY_INFORMATION. PROCESS_QUERY_LIMITED_INFORMATION alone won't do (where it differs from QueryFullProcessImageNameW)."
keywords: [process path, device path, psapi, exe path, harddiskvolume]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetProcessImageFileNameW(
  HANDLE hProcess,
  LPWSTR lpImageFileName,
  DWORD  nSize
);
```

You need `psapi.lib` when linking.

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | The process handle. Must include `PROCESS_QUERY_INFORMATION` (`0x0400`) access |
| lpImageFileName | <span class="sal sal-out">[out]</span> | LPWSTR | Unicode text buffer the answer path is written into |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (number of characters) |

## Values

### The returned path form — device path

| Example | Meaning |
|---|---|
| `\Device\HarddiskVolume3\Windows\System32\notepad.exe` | `\Windows\System32\notepad.exe` on this machine's volume number 3. `HarddiskVolume3` is usually the C: drive, but not always — the number can differ on every machine |
| `\Device\Mup\server\share\app.exe` | A program running from a network share (`Mup` = the part that handles network paths) |

If you want to swap in a drive letter, match against what
`QueryDosDeviceW(L"C:", ...)` returns, `\Device\HarddiskVolume3`, and swap.

### Access rights needed on hProcess

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | The right to ask for full process information. This API needs this |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | The right to ask for only some information. Not enough for this API |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the process itself — a number that says "I'll use this one" |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295) |
| `LPWSTR` | The address of Unicode (wide char, 2 bytes per character) text |
| **Device path** | The path as Windows internally (the kernel) sees it. A drive letter (C:) is just a shorthand name for users — inside it's called `\Device\HarddiskVolume3` |
| **Volume** | One piece a disk is divided into (a formatted partition). Each of C:, D: is a volume |

## Return value

On success, the number of characters written into the buffer
(not counting the final null character). On failure, `0` — check `GetLastError()`.

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE,
                           GetCurrentProcessId());
    if (!h) { printf("open fail: %lu\n", GetLastError()); return 1; }

    WCHAR path[MAX_PATH];
    DWORD n = GetProcessImageFileNameW(h, path, MAX_PATH);
    if (n > 0)
        printf("%ls\n", path);   /* \Device\HarddiskVolume3\... form */
    else
        printf("fail: %lu\n", GetLastError());

    CloseHandle(h);
    return 0;
}
```
