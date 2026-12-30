---
title: "What is Error Code"
description: "When an API fails, Windows gives a number for the reason — the error code. Get it with GetLastError and turn it into text with FormatMessageW."
---

**When an API fails, Windows gives a number for the reason — that is the error code.** You get it with GetLastError and can turn it into readable text with FormatMessageW. NT APIs use a different numbering system, NTSTATUS.

## Think of it this way

Like a diagnosis code at a hospital — you look at the number and look up what happened in the dictionary.

## Key points

| Item | Meaning |
|---|---|
| ERROR_ACCESS_DENIED (5) | No permission |
| ERROR_FILE_NOT_FOUND (2) | File not found |
| ERROR_INVALID_HANDLE (6) | The handle is wrong |
| NTSTATUS 0xC0000022 | Access denied, NT side |

## Good to know

- Call GetLastError immediately whenever an API fails — calling another API can change the value.
- On success the error code means nothing — only look at it after a failure.
- For NTSTATUS, 0 means success, and a negative value (0xC...) means an error.

## Related APIs

[GetLastError](/gwapi/en/api/getlasterror/) · [FormatMessageW](/gwapi/en/api/formatmessagew/)
