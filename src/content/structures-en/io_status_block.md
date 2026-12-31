---
name: IO_STATUS_BLOCK
header: winternl.h (NT native)
summary: >-
  Struct returning the result of an NT I/O operation (status + bytes transferred).
related: [NtCreateFile, NtReadFile, NtWriteFile, NtQueryInformationFile]
last_updated: "2026-12-31"
---

Required by NtCreateFile/NtReadFile etc. — Win32 APIs use it internally and translate the error.

## Definition

```c
typedef struct _IO_STATUS_BLOCK {
  union {
    NTSTATUS Status;   // STATUS_SUCCESS (0) စသည်
    PVOID    Pointer;
  };
  ULONG_PTR Information; // byte အရေအတွက် / FILE_CREATED စသည်
} IO_STATUS_BLOCK;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Status` | NTSTATUS | Operation result — STATUS_SUCCESS (0), STATUS_PENDING (0x103), etc. |
| `Information` | ULONG_PTR | Bytes transferred, or FILE_CREATED/FILE_OPENED, etc. |

## Pitfalls

- With async I/O, do not touch the struct until completion.
- On NtCreateFile success, Information says FILE_CREATED (2) / FILE_OPENED (1), etc.
