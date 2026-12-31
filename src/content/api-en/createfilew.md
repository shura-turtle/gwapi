---
name: CreateFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Despite the name CreateFile, it does not only create new files. It is
  the API that gets you a <b>handle</b> — like a ticket for handling
  things — for existing files, folders, pipes, and devices too. Only with
  a handle can you go on to use ReadFile / WriteFile.
why_use: >-
  To read or write a file on Windows, you first take a handle with this
  API. Without a handle you cannot touch the file directly.
related: [ReadFile, WriteFile, CloseHandle, NtCreateFile]
pitfalls:
  - "On failure it does not return NULL — it returns INVALID_HANDLE_VALUE. The place beginners get wrong most often."
  - "Close the handle with CloseHandle when done. Not closing it leaks the handle and may stop other programs opening the file."
keywords: [file, handle, CreateFileA, open file]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateFileW(
  LPCWSTR               lpFileName,
  DWORD                 dwDesiredAccess,
  DWORD                 dwShareMode,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes,
  DWORD                 dwCreationDisposition,
  DWORD                 dwFlagsAndAttributes,
  HANDLE                hTemplateFile
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the file to open, as a Unicode string. E.g. `L"C:\\test.txt"` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What you want to do — `GENERIC_READ` to read, `GENERIC_WRITE` to write, combine with `\|` for both |
| dwShareMode | <span class="sal sal-in">[in]</span> | DWORD | Whether other programs may open it while you have it open. `FILE_SHARE_READ` lets others read |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally just `NULL`. Only used when special security is needed |
| dwCreationDisposition | <span class="sal sal-in">[in]</span> | DWORD | What to do if the file already exists — `OPEN_EXISTING` opens only if it exists, `CREATE_ALWAYS` recreates it |
| dwFlagsAndAttributes | <span class="sal sal-in">[in]</span> | DWORD | Normally `FILE_ATTRIBUTE_NORMAL`. `FILE_FLAG_OVERLAPPED` for async I/O |
| hTemplateFile | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Normally just `NULL` |

## Values

**[dwDesiredAccess, dwShareMode, dwCreationDisposition, dwFlagsAndAttributes values →](/gwapi/en/api/createfilew/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hTemplateFile`** — a handle to an object. Obtained from: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A handle on success. On failure, `INVALID_HANDLE_VALUE`, and check the reason with `GetLastError()`.

## Example

```c
HANDLE h = CreateFileW(L"C:\\test.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... ReadFile(h, ...) ... */
CloseHandle(h);   /* do not forget to close it when done */
```

## Malicious usage

**Attacker view** — As the doorway for opening files, much malware starts here. Ransomware uses it to open document files with write access and replace their contents with an encrypted form (Data Encrypted for Impact, MITRE ATT&CK T1486). It often comes with the step of destroying backups and shadow copies so recovery is impossible (Inhibit System Recovery, T1490). Devices and pipes are also opened with this API, so it can be the start of driver communication and named-pipe C2 as well.

**Defender view** — Many files with a new extension appearing in a row in Sysmon Event 11 (FileCreate), combined with Sysmon 23/26 (FileDelete), and non-standard programs bulk-opening user document folders.

Defense — keep backups offline / immutable, enable folder protection like Controlled Folder Access, and alert on processes changing many files in a row.
