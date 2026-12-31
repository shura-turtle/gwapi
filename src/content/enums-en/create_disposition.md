---
name: Create Disposition
header: winbase.h / winternl.h
summary: >-
  Values choosing what happens when a file exists or not — both Win32 and NT forms.
related: [CreateFileW, NtCreateFile]
last_updated: "2026-12-31"
---

CreateFileW's dwCreationDisposition and NtCreateFile's CreateDisposition mean the same things but with different numbers — mixing them is a bug.

## Win32 — CreateFileW

| Value | Name | Meaning |
|---|---|---|
| `1` | `CREATE_NEW` | Create only — fail if it exists (ERROR_FILE_EXISTS) |
| `2` | `CREATE_ALWAYS` | Create, truncating any existing file |
| `3` | `OPEN_EXISTING` | Open only — fail if missing (ERROR_FILE_NOT_FOUND) |
| `4` | `OPEN_ALWAYS` | Open if present, create if not |
| `5` | `TRUNCATE_EXISTING` | Open and truncate an existing file |

## NT — NtCreateFile

| Value | Name | Meaning |
|---|---|---|
| `0` | `FILE_SUPERSEDE` | Replace if present, create if not |
| `1` | `FILE_OPEN` | Open only |
| `2` | `FILE_CREATE` | Create only |
| `3` | `FILE_OPEN_IF` | Open if present, create if not |
| `4` | `FILE_OVERWRITE` | Open and overwrite existing |
| `5` | `FILE_OVERWRITE_IF` | Overwrite if present, create if not |

## Pitfalls

- On NtCreateFile success, IO_STATUS_BLOCK.Information says FILE_CREATED (2) / FILE_OPENED (1) / FILE_OVERWRITTEN (3) — whether you created it.
- CREATE_ALWAYS keeps the existing file's attributes/security and only truncates the content.
