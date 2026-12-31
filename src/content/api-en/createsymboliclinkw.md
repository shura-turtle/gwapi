---
name: CreateSymbolicLinkW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  Creates a symbolic link pointing at a file or folder — like a shortcut, but at system level.
why_use: >-
  Pointing a single `latest` name at versioned folders, or redirecting a path without moving data.
related: [CreateDirectoryW, DeleteFileW, GetFileAttributesW]
pitfalls:
  - "It normally needs admin rights or Developer Mode — otherwise ERROR_PRIVILEGE_NOT_HELD."
  - "Linking to a folder needs SYMBOLIC_LINK_FLAG_DIRECTORY — without it the link is broken."
keywords: [symlink, symbolic link, CreateSymbolicLinkA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOLEAN CreateSymbolicLinkW(
  LPCWSTR lpSymlinkFileName,
  LPCWSTR lpTargetFileName,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSymlinkFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the link to create |
| lpTargetFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Target path the link points to |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `SYMBOLIC_LINK_FLAG_*` flags |

## Values

**[dwFlags, Common errors Values →](/gwapi/en/api/createsymboliclinkw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |

## Return value

`TRUE` (BOOLEAN) on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
if (!CreateSymbolicLinkW(L"C:\\data\\latest", L"C:\\data\\v2",
                         SYMBOLIC_LINK_FLAG_DIRECTORY))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Symlinks enable link-following attacks that trick a privileged program into writing where it should not — for example a link in a temp folder that an installer then writes through.

**Defender view** — Defense — privileged programs should check for reparse points before writing and avoid user-writable folders.
