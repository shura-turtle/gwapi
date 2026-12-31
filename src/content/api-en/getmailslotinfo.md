---
name: GetMailslotInfo
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Tells you how many messages are waiting in a mailslot and how big the next message is. Looking first, without reading.
why_use: >-
  To check, before calling ReadFile, whether a message is there and how big a buffer you need. Used in a polling pattern (checking again and again).
related: [CreateMailslotW, SetMailslotInfo, ReadFile, PeekNamedPipe]
pitfalls:
  - "If lpNextSize is MAILSLOT_NO_MESSAGE (-1), there is no message yet — calling ReadFile will wait until the timeout."
  - "Outputs you don't need can be given as NULL."
  - "A new message can arrive between checking and reading — the numbers are only the state at that moment."
keywords: [mailslot info, message waiting, poll]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetMailslotInfo(
  HANDLE  hMailslot,
  LPDWORD lpMaxMessageSize,
  LPDWORD lpNextSize,
  LPDWORD lpMessageCount,
  LPDWORD lpReadTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMailslot | <span class="sal sal-in">[in]</span> | HANDLE | Mailslot handle |
| lpMaxMessageSize | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Maximum message size (NULL if not needed) |
| lpNextSize | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Size of the next message. `MAILSLOT_NO_MESSAGE` if there is none |
| lpMessageCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Number of waiting messages |
| lpReadTimeout | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Current read timeout (ms) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Mailslot values

| Name | Hex | Meaning |
|---|---|---|
| `MAILSLOT_WAIT_FOREVER` | `0xFFFFFFFF (-1)` | Wait forever until a message arrives |
| `MAILSLOT_NO_MESSAGE` | `0xFFFFFFFF (-1)` | There is no next message (in GetMailslotInfo) |
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Creation failed |
| `GENERIC_WRITE` | `0x40000000` | The access the sender uses in CreateFileW |
| `FILE_SHARE_READ` | `0x00000001` | For the sender to open with sharing |
| `OPEN_EXISTING` | `0x00000003 (3)` | Open an existing mailslot |

Name format: `\\.\mailslot\name` (local); `\\*\mailslot\name` broadcasts within the domain.

## Terms

| Term | Explanation |
|---|---|
| **Mailslot** | Like a letter box — the creator only reads, senders open it by name and drop in short messages. There is no way to send a reply back (one-way) |
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one". Handles of different types can't be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPDWORD` | The address of a DWORD variable — for writing the answer into. `NULL` if not needed |

## Return value

`TRUE` on success. On failure, `FALSE` + `GetLastError()`.

## Example

```c
DWORD nextSize = 0, count = 0;
if (GetMailslotInfo(hSlot, NULL, &nextSize, &count, NULL) &&
    nextSize != MAILSLOT_NO_MESSAGE) {
    printf("%lu messages, next=%lu bytes\n", count, nextSize);
    /* now you can call ReadFile */
}
```
