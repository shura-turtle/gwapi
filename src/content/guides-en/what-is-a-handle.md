---
title: "What is a Handle"
description: "A handle is a ticket Windows gives you — it is not the file or process itself. A beginner-friendly explanation."
---

**A handle is just a numbered ticket Windows gives you.** It is not the file itself, and it is not the process itself. It's the ticket you show Windows to say, "I'm going to use this file."

## Think of it this way

When you queue at a bank, you get a numbered ticket. That ticket isn't the bank itself, and it isn't money either. But when your turn comes, you only get served if you show the ticket. A handle is exactly the same —

- Open a file with [CreateFileW](/gwapi/en/api/createfilew/) and Windows gives you back a handle
- Every time you call [ReadFile](/gwapi/en/api/readfile/) / [WriteFile](/gwapi/en/api/writefile/), you show that number — it means "read the file I opened just now"
- When you're done, you hand the ticket back with [CloseHandle](/gwapi/en/api/closehandle/)

The number itself means nothing. It's only useful inside your own program. You can't pass this number to another program — at their end, that number might be something else entirely.

## Why it's built this way

Windows manages files and processes itself. If it let your program hold them directly, the whole system could break. So Windows uses this pattern: "just take a ticket; when you want something done, show the ticket and tell me to do it." When it hands over the ticket, Windows also decides what you're allowed to do with it — with a read-only ticket, you can't write.

## Kinds of handles

| Category | Ticket for what | Which API you get it from |
|---|---|---|
| File | An open file | CreateFileW |
| Process | A program that is running | OpenProcess / CreateProcessW |
| Thread | A line of work inside a program | CreateThread / OpenThread |
| Mutex / Event / Semaphore | Things threads use to wait for / signal each other | CreateMutexW / CreateEventW |
| Registry key | A folder-like thing in the registry | RegOpenKeyExW |
| Token | A user's identity + rights | OpenProcessToken / LogonUserW |
| Service | A Windows service | OpenServiceW |

> **Careful:** a socket is not a handle. It looks similar, but it's Winsock's own separate number — to close it you use [closesocket](/gwapi/en/api/closesocket/), not `CloseHandle`. A registry key is closed with `RegCloseKey`, and a service with `CloseServiceHandle`.

## CloseHandle — handing the ticket back

When you're done, hand the ticket back. If you don't, records pile up on the Windows side, and if the program runs for a long time they can run out (a handle leak). But —

- Don't close a ticket that's already been closed — the number may already have been reused for something else
- Closing only closes the ticket. It doesn't delete the file, and it doesn't kill the process

## The failure values — NULL and INVALID_HANDLE_VALUE

When an API fails, it gives back an error value instead of a ticket. There are two kinds, so they're easy to mix up —

| Value | Which APIs return it |
|---|---|
| INVALID_HANDLE_VALUE (-1) | CreateFileW, FindFirstFileW — the file-opening APIs |
| NULL (0) | OpenProcess, CreateThread, CreateMutexW — most of the rest |

That's why every API page states "what comes back if it fails." Check first after opening, then use it.

## Pseudo-handles — fake tickets

What [GetCurrentProcess](/gwapi/en/api/getcurrentprocess/) gives back isn't a real ticket. It's a special value, `(HANDLE)-1`, meaning "my own process itself." Likewise, `GetCurrentThread` gives `(HANDLE)-2`. You don't need to close these with `CloseHandle`, and closing them does nothing.

## Next step

Now that the ticket makes sense, read the [Process Access guide](/gwapi/en/guides/process-access/) next — it explains what permissions you can ask for when you take a process ticket. Then head to the [OpenProcess](/gwapi/en/api/openprocess/) page.
