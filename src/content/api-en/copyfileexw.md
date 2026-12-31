---
name: CopyFileExW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Copies a file with progress reporting and the ability to cancel midway — the advanced version of CopyFileW.
why_use: >-
  Showing a progress bar and a cancel button while copying a large file.
related: [CopyFileW, MoveFileExW, DeleteFileW]
pitfalls:
  - "A `NULL` callback means no progress — then it behaves like CopyFileW."
  - "Cancelling can leave a partial file — choose flags such as COPY_FILE_FAIL_IF_EXISTS carefully."
keywords: [copy, progress, cancel, CopyFileExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL CopyFileExW(
  LPCWSTR            lpExistingFileName,
  LPCWSTR            lpNewFileName,
  LPPROGRESS_ROUTINE lpProgressRoutine,
  LPVOID             lpData,
  LPBOOL             pbCancel,
  DWORD              dwCopyFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the original file |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path the copy goes to |
| lpProgressRoutine | <span class="sal sal-in">[in]</span> | LPPROGRESS_ROUTINE | Callback notified of progress; `NULL` if not needed |
| lpData | <span class="sal sal-in">[in]</span> | LPVOID | Your data passed through to the callback |
| pbCancel | <span class="sal sal-inout">[in, out]</span> | LPBOOL | Copying stops when this becomes `TRUE`; `NULL` if not needed |
| dwCopyFlags | <span class="sal sal-in">[in]</span> | DWORD | `COPY_FILE_*` flags |

## Values

**[dwCopyFlags Values →](/gwapi/en/api/copyfileexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `LPPROGRESS_ROUTINE` | Address of your own function notified of progress (a callback) |
| `LPVOID` | Address of unspecified type — points at the struct/data you pass |
| `LPBOOL` | Address of a BOOL — the API can read and change it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |

## Return value

`TRUE` on success; `FALSE` + `GetLastError()` on failure/cancel (`ERROR_REQUEST_ABORTED` for cancel).

## Example

```c
BOOL cancel = FALSE;
if (!CopyFileExW(L"C:\\data\\big.iso", L"D:\\big.iso", NULL, NULL, &cancel, 0))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Used to gather large files into a staging folder or send a payload to another machine (T1074.001 / T1570); the progress callback makes it look like a GUI program.

**Defender view** — New executables arriving from a share in Sysmon Event 11 (FileCreate).

Defense — restrict admin shares and inspect every new file arriving over a share.
