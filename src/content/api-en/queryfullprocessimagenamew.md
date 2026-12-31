---
name: QueryFullProcessImageNameW
dll: kernel32.dll
header: winbase.h
category: process-thread
status: documented
min_windows: Windows Vista+
summary: >-
  Gets the full path of a process's exe file (e.g. C:\Windows\notepad.exe).
  The W is the Unicode (wide char) version.
why_use: >-
  Used when you want to know from a PID "which program is this, which file is it from".
  Because it works even with minimal access such as PROCESS_QUERY_LIMITED_INFORMATION,
  you can often get the name even of admin processes — that is its advantage.
related: [OpenProcess, GetProcessImageFileNameW, GetModuleFileNameExW]
pitfalls:
  - "lpdwSize is the buffer size on the way in (number of characters), and on the way out the number of characters written (excluding the final null). Remember it is a parameter used both ways."
  - "If the buffer is too small it returns FALSE and GetLastError is ERROR_INSUFFICIENT_BUFFER (122). Giving a large buffer (32768) is safe."
keywords: [process path, exe path, image name, process name, file path]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryFullProcessImageNameW(
  HANDLE hProcess,
  DWORD  dwFlags,
  LPWSTR lpExeName,
  PDWORD lpdwSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Process handle. It must include `PROCESS_QUERY_INFORMATION` (`0x0400`) or `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Chooses the path format. See the values table below |
| lpExeName | <span class="sal sal-out">[out]</span> | LPWSTR | Unicode string buffer the answer path will be written into |
| lpdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | On the way in — buffer size (number of characters). On the way out — number of characters written (excluding the final null character) |

## Values

### dwFlags — path format

| Name | Hex | Meaning |
|---|---|---|
| (0 — no name) | `0x00000000` | Win32-format path. E.g. `C:\Windows\System32\notepad.exe`. Normally just use this |
| `PROCESS_NAME_NATIVE` | `0x00000001` | Native (NT) format path. E.g. `\Device\HarddiskVolume3\Windows\System32\notepad.exe`. No drive letter (C:) |

### Access rights required on hProcess

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Permission to query full process information |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Permission to query only some information. For this API this alone is enough and easier to get |

Either one of the two is enough. Getting the handle with `OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid)`
is the best practice.

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the process itself — it is a number saying "I will use this" |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| `LPWSTR` | The address of a Unicode (wide char, 2 bytes per character) string |
| `PDWORD` | The address of a DWORD variable. The API writes the answer into it |
| **Image** | Here it is not a picture — it means the exe file itself on disk |
| **Native path** | The path format used inside Windows (the kernel). Instead of a drive letter it uses a device name like `\Device\HarddiskVolume3` |

## Return value

On success `TRUE`, a null-terminated path in the buffer,
and the character count (excluding null) in `*lpdwSize`.
On failure `FALSE` — check `GetLastError()`. If the buffer is small,
`ERROR_INSUFFICIENT_BUFFER` (122); if access is insufficient, `ERROR_ACCESS_DENIED` (5).

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD pid = GetCurrentProcessId();
    HANDLE h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid);
    if (!h) { printf("open fail: %lu\n", GetLastError()); return 1; }

    WCHAR path[MAX_PATH];
    DWORD size = MAX_PATH;
    if (QueryFullProcessImageNameW(h, 0, path, &size))
        printf("%ls (%lu chars)\n", path, size);
    else
        printf("query fail: %lu\n", GetLastError());

    CloseHandle(h);
    return 0;
}
```
