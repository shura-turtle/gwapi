---
name: CreateMailslotW
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Creates a mailslot — like a letter box: the creator only reads, and
  other programs drop short messages in by name.
why_use: >-
  A simple IPC method for one-way announcements/signals. Easier than a
  pipe where no reply is needed. But modern code uses it less and less.
related: [GetMailslotInfo, SetMailslotInfo, CreateNamedPipeW, ReadFile, CreateFileW]
pitfalls:
  - "The sender opens the mailslot name with CreateFileW using GENERIC_WRITE and sends with WriteFile. The creator reads with ReadFile."
  - "A message larger than 424 bytes cannot be sent by broadcast (\\*\\...). Locally too, the nMaxMessageSize limit applies."
  - "No guarantees — messages can be lost and there is no delivery confirmation. Do not use it for important data."
  - "If a mailslot with the same name already exists, it fails (ERROR_ALREADY_EXISTS 183 may occur)."
keywords: [mailslot, CreateMailslotA, IPC, letter box, broadcast]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateMailslotW(
  LPCWSTR               lpName,
  DWORD                 nMaxMessageSize,
  DWORD                 lReadTimeout,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Mailslot name. Form `\\.\mailslot\name` |
| nMaxMessageSize | <span class="sal sal-in">[in]</span> | DWORD | Maximum size of one message (bytes). 0 = unlimited |
| lReadTimeout | <span class="sal sal-in">[in]</span> | DWORD | How long ReadFile waits (ms). `MAILSLOT_WAIT_FOREVER` = forever, 0 = do not wait |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Mailslot values

| Name | Hex | Meaning |
|---|---|---|
| `MAILSLOT_WAIT_FOREVER` | `0xFFFFFFFF (-1)` | Wait forever until a message arrives |
| `MAILSLOT_NO_MESSAGE` | `0xFFFFFFFF (-1)` | No next message (in GetMailslotInfo) |
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Creation failed |
| `GENERIC_WRITE` | `0x40000000` | Access the sender uses in CreateFileW |
| `FILE_SHARE_READ` | `0x00000001` | For the sender to open it shared |
| `OPEN_EXISTING` | `0x00000003 (3)` | Open an existing mailslot |

Name forms: `\\.\mailslot\name` (local), `\\*\mailslot\name` broadcasts within the domain.

## Terms

| Term | Explanation |
|---|---|
| **Mailslot** | Like a letter box — the creator only reads; senders open it by name and drop in short messages. There is no way to reply (one-way) |
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Different types cannot be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` | Address of a Unicode string |
| `DWORD` | 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

A mailslot handle on success. `INVALID_HANDLE_VALUE` + `GetLastError()` on failure. Close it with `CloseHandle` when done.

## Example

```c
HANDLE hSlot = CreateMailslotW(L"\\.\\mailslot\\myslot",
                               0, MAILSLOT_WAIT_FOREVER, NULL);
if (hSlot == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError()); return 1;
}
char buf[512]; DWORD got = 0;
ReadFile(hSlot, buf, sizeof(buf), &got, NULL); /* wait for and read a message */
```
