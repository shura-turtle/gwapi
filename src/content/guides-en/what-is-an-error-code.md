---
title: "What is Error Code"
description: "API failure reason as a number. GetLastError gets it, FormatMessageW makes text."
---

**When an API fails, Windows gives a number for the reason — the error code.** GetLastError gets it, FormatMessageW makes it text. NT APIs use NTSTATUS instead.

| Item | Meaning |
|---|---|
| ERROR_ACCESS_DENIED (5) | No permission |
| ERROR_FILE_NOT_FOUND (2) | File not found |
| ERROR_INVALID_HANDLE (6) | Handle is wrong |
| NTSTATUS 0xC0000022 | Access denied, NT side |

- Call GetLastError immediately on failure — another API call can change it.
- On success the code means nothing; only check after failure.
- NTSTATUS: 0 = success, negative (0xC...) = error.

## Related APIs

[GetLastError](/gwapi/en/api/getlasterror/) · [FormatMessageW](/gwapi/en/api/formatmessagew/)
