---
name: SetMailslotInfo
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Changes a mailslot's read timeout — how long ReadFile waits for a message.
why_use: >-
  When you want to change the timeout set at creation later — for example, switching from waiting forever to not waiting (polling).
related: [CreateMailslotW, GetMailslotInfo, ReadFile]
pitfalls:
  - "With timeout 0, ReadFile returns immediately if there is no message (ERROR_SEM_TIMEOUT 121 may occur). Combine with Sleep so it does not become a CPU-eating loop."
  - "With MAILSLOT_WAIT_FOREVER (-1) it returns only when a message arrives — the thread can get stuck."
keywords: [mailslot timeout, wait time]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetMailslotInfo(
  HANDLE hMailslot,
  DWORD  lReadTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMailslot | <span class="sal sal-in">[in]</span> | HANDLE | Mailslot handle |
| lReadTimeout | <span class="sal sal-in">[in]</span> | DWORD | Time to wait (ms). 0 = do not wait, `MAILSLOT_WAIT_FOREVER` = forever |

## Values

**[Mailslot Values →](/gwapi/en/api/setmailslotinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Mailslot** | Like a letter box — the creator only reads; senders open it by name and drop in short messages. There is no way to reply (one-way) |
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this". Different types cannot be mixed even if the numbers match. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
/* wait only 1 second */
SetMailslotInfo(hSlot, 1000);
char buf[512]; DWORD got = 0;
if (!ReadFile(hSlot, buf, sizeof(buf), &got, NULL))
    printf("no message: %lu\n", GetLastError());
```
