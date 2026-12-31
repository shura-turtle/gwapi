---
title: "What is a Handle"
description: "A handle is a numbered ticket from Windows — not the file or process itself."
---

**A handle is a numbered ticket Windows gives you** — not the file/process itself. You show it to use the thing.

- [CreateFileW](/gwapi/en/api/createfilew/) opens a file, returns a handle
- [ReadFile](/gwapi/en/api/readfile/) / [WriteFile](/gwapi/en/api/writefile/) take that number: "the file I opened"
- Done → hand it back with [CloseHandle](/gwapi/en/api/closehandle/)

The number means nothing alone and works only in your program — in another program it may be something else. Windows keeps the real object and sets your permissions at ticket issue: read-only ticket can't write.

## Kinds of handles

| Category | For | From |
|---|---|---|
| File | Open file | CreateFileW |
| Process | Running program | OpenProcess / CreateProcessW |
| Thread | Line of work in a program | CreateThread / OpenThread |
| Mutex / Event / Semaphore | Thread wait/signal | CreateMutexW / CreateEventW |
| Registry key | Registry folder | RegOpenKeyExW |
| Token | User identity + rights | OpenProcessToken / LogonUserW |
| Service | Windows service | OpenServiceW |

> **Careful:** a socket is not a handle — close with [closesocket](/gwapi/en/api/closesocket/), not `CloseHandle`. Registry key: `RegCloseKey`. Service: `CloseServiceHandle`.

## Closing

Not closing leaks handles; long-running programs can run out.

- Don't double-close — the number may be reused for something else.
- Closing closes only the ticket: file not deleted, process not killed.

## Failure values

| Value | Returned by |
|---|---|
| INVALID_HANDLE_VALUE (-1) | CreateFileW, FindFirstFileW (file-opening APIs) |
| NULL (0) | OpenProcess, CreateThread, CreateMutexW, most others |

Check the return before use; each API page states its failure value.

## Pseudo-handles

[GetCurrentProcess](/gwapi/en/api/getcurrentprocess/) returns `(HANDLE)-1` ("my own process"), `GetCurrentThread` returns `(HANDLE)-2`. Not real tickets; closing does nothing.

Next: [Process Access](/gwapi/en/guides/process-access/) → [OpenProcess](/gwapi/en/api/openprocess/)
