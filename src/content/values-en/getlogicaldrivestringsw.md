---
title: "GetLogicalDriveStringsW Values"
api: "GetLogicalDriveStringsW"
slug_ref: "getlogicaldrivestringsw"
---

All the values used on this page are collected here — no need to look elsewhere.

## Buffer format

| Name | Hex | Meaning |
|---|---|---|
| `C:\<NUL>D:\<NUL><NUL>` | `—` | Each drive separated by `\0`, with an extra `\0` at the end |
| `MAX_PATH` | `260` | Usual buffer size — enough for all 26 drives |
