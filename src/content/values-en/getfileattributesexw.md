---
title: "GetFileAttributesExW Values"
api: "GetFileAttributesExW"
slug_ref: "getfileattributesexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## fInfoLevelId — kind of information requested

| Name | Hex | Meaning |
|---|---|---|
| `GetFileExInfoStandard` | `0x0` | Attributes, the three times, and size |
| `GetFileExMaxInfoLevel` | `0x1` | Upper-bound marker — never pass it |

## dwFileAttributes — main FILE_ATTRIBUTE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `FILE_ATTRIBUTE_READONLY` | `0x00000001` | Read-only |
| `FILE_ATTRIBUTE_HIDDEN` | `0x00000002` | Hidden |
| `FILE_ATTRIBUTE_SYSTEM` | `0x00000004` | System file |
| `FILE_ATTRIBUTE_DIRECTORY` | `0x00000010` | It is a folder |
| `FILE_ATTRIBUTE_ARCHIVE` | `0x00000020` | Archive bit |
| `FILE_ATTRIBUTE_REPARSE_POINT` | `0x00000400` | Reparse point such as a symlink/junction |
