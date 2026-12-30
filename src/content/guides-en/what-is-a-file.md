---
title: "What is a File / Path"
description: "A file is a bundle of data stored on disk. A path is the text route you take to reach that file, like C:\\Users\\bro\\note.txt."
---

**A file is a bundle of data stored on disk.** A path is the text route you take to reach that file — for example, `C:\Users\bro\note.txt`.

## Think of it this way

Like a home address — the drive (C:) is the city, the folders are the streets, and the file name is the house number.

## The key points

| Item | Meaning |
|---|---|
| Absolute path | Written out in full from C:\ |
| Relative path | Written starting from the current folder |
| Extension | A type marker like .txt or .exe |
| File handle | The ticket for an open file |

## Things to know

- CreateFileW both creates a new file and opens an existing one — the name is confusing.
- Read with ReadFile, write with WriteFile, then CloseHandle when you're done.
- A path normally has a 260-character limit — prefix it with `\\?\` to go past it.

## Related APIs

[CreateFileW](/gwapi/en/api/createfilew/) · [ReadFile](/gwapi/en/api/readfile/)
