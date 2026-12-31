---
title: "What is a File / Path"
description: "A file is data on disk. A path is the text route to it, like C:\\Users\\bro\\note.txt."
---

**A file is data stored on disk.** A path is the text route to it — e.g. `C:\Users\bro\note.txt`.

| Item | Meaning |
|---|---|
| Absolute path | Full, from `C:\` |
| Relative path | From the current folder |
| Extension | Type marker, e.g. .txt, .exe |
| File handle | Ticket for an open file |

- CreateFileW creates a new file *and* opens an existing one.
- ReadFile / WriteFile, then CloseHandle.
- Paths normally cap at 260 chars — prefix `\\?\` to exceed it.

## Related APIs

[CreateFileW](/gwapi/en/api/createfilew/) · [ReadFile](/gwapi/en/api/readfile/)
